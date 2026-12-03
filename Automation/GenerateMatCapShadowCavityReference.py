#!/usr/bin/env python3
"""CPU reference of the MatCap shadow + cavity shader math: 82be297 (BEFORE) vs the fix (AFTER).

Mirrors, line for line, the .slang functions in
Engine/Shaders/GeometricRaster/WorldViewportRadiometricCompute.slang:
  TraceSceneMatCapRayDistance, SampleMatCapShadowTap, SampleMatCapCheapShadow,
  SampleMatCapCavityRay, EvaluateMatCapCavityFactor, EvaluateMatCapSurface
against a small analytic test room (floor, cove back wall, optional side wall, an elevated
car with glass canopy and four wheels, a smooth-shaded prism and a light stand).

It verifies the ALGORITHM (ray reach, occluder set, terminator, cavity reach and falloff).
It is not an engine GPU capture.

Sheets (2x2 panels): lit mode 1 | lit mode 2 / shadow visibility | cavity factor.
"""
from __future__ import annotations

import argparse
import math
import pathlib
import struct
import zlib

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
DEFAULT_OUT = REPO_ROOT / "Exhibits" / "Images" / "MatCap"

W, H = 480, 304
TAN_HALF_FOV = math.tan(math.radians(28.0))
ASPECT = W / H


# ---------------------------------------------------------------- vector helpers
def norm(v):
    l = math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) or 1.0
    return (v[0] / l, v[1] / l, v[2] / l)


def dot(a, b):
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]


def cross(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])


def add(a, b, s=1.0):
    return (a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s)


def sat(x):
    return 0.0 if x < 0.0 else (1.0 if x > 1.0 else x)


def smoothstep(a, b, x):
    t = sat((x - a) / (b - a))
    return t * t * (3.0 - 2.0 * t)


# ---------------------------------------------------------------- scene primitives
class Box:
    """Axis-aligned box. opaque=False models glass (skipped by shadow any-hit)."""

    def __init__(self, lo, hi, base, opaque=True, casts=True):
        self.lo, self.hi, self.base = lo, hi, base
        self.opaque, self.casts = opaque, casts

    def hit(self, o, d, tmin, tmax):
        t0, t1 = tmin, tmax
        axis_hit, sign_hit = -1, 0.0
        for axis in range(3):
            if abs(d[axis]) < 1e-12:
                if o[axis] < self.lo[axis] or o[axis] > self.hi[axis]:
                    return None
                continue
            ta = (self.lo[axis] - o[axis]) / d[axis]
            tb = (self.hi[axis] - o[axis]) / d[axis]
            s = -1.0
            if ta > tb:
                ta, tb = tb, ta
                s = 1.0
            if ta > t0:
                t0, axis_hit, sign_hit = ta, axis, s
            if tb < t1:
                t1 = tb
            if t0 > t1:
                return None
        if axis_hit < 0:
            return None
        n = [0.0, 0.0, 0.0]
        n[axis_hit] = sign_hit
        return t0, tuple(n), tuple(n)


class Prism:
    """Vertical n-gon prism with smooth (radial) shading normals: models a low-poly smooth body."""

    def __init__(self, cx, cy, r, z0, z1, sides, base, opaque=True, casts=True):
        self.cx, self.cy, self.r, self.z0, self.z1 = cx, cy, r, z0, z1
        self.sides, self.base = sides, base
        self.opaque, self.casts = opaque, casts
        self.normals = []
        for i in range(sides):
            a = 2.0 * math.pi * (i + 0.5) / sides
            self.normals.append((math.cos(a), math.sin(a), 0.0))
        self.plane_d = [self.cx * n[0] + self.cy * n[1] + r * math.cos(math.pi / sides) for n in self.normals]

    def hit(self, o, d, tmin, tmax):
        t0, t1 = tmin, tmax
        n_hit = None
        for n, pd in zip(self.normals, self.plane_d):
            denom = dot(n, d)
            dist = pd - dot(n, o)
            if abs(denom) < 1e-12:
                if dist < 0.0:
                    return None
                continue
            t = dist / denom
            if denom < 0.0:
                if t > t0:
                    t0, n_hit = t, n
            else:
                if t < t1:
                    t1 = t
            if t0 > t1:
                return None
        for nz, zp in ((1.0, self.z1), (-1.0, self.z0)):
            denom = d[2] * nz
            dist = (zp - o[2]) * nz
            if abs(denom) < 1e-12:
                if dist < 0.0:
                    return None
                continue
            t = dist / denom
            if denom < 0.0:
                if t > t0:
                    t0, n_hit = t, (0.0, 0.0, nz)
            else:
                if t < t1:
                    t1 = t
            if t0 > t1:
                return None
        if n_hit is None:
            return None
        p = add(o, d, t0)
        if n_hit[2] != 0.0:
            return t0, n_hit, n_hit
        radial = norm((p[0] - self.cx, p[1] - self.cy, 0.0))
        return t0, n_hit, radial


class Rect:
    """Axis-aligned rectangle: axis 0 -> plane x=coord, 1 -> y=coord, 2 -> z=coord."""

    def __init__(self, axis, coord, normal_sign, a0, a1, b0, b1, base, opaque=True, casts=True):
        self.axis, self.coord, self.ns = axis, coord, normal_sign
        self.a0, self.a1, self.b0, self.b1 = a0, a1, b0, b1
        self.base = base
        self.opaque, self.casts = opaque, casts

    def hit(self, o, d, tmin, tmax):
        denom = d[self.axis]
        if abs(denom) < 1e-12:
            return None
        t = (self.coord - o[self.axis]) / denom
        if t < tmin or t > tmax:
            return None
        p = add(o, d, t)
        u, v = [(1, 2), (0, 2), (0, 1)][self.axis]
        if not (self.a0 <= p[u] <= self.a1 and self.b0 <= p[v] <= self.b1):
            return None
        n = [0.0, 0.0, 0.0]
        n[self.axis] = self.ns
        return t, tuple(n), tuple(n)


def build_scene(side_wall):
    prims = [
        # test floor: visible to the camera and to cavity rays, but not a shadow caster (Lobby 1 flags)
        Rect(2, 0.0, 1.0, -14.0, 14.0, -14.0, 14.0, (0.36, 0.37, 0.40), casts=False),
        # cove back wall (casts)
        Rect(1, 8.6, -1.0, -14.0, 14.0, 0.0, 7.0, (0.50, 0.50, 0.52)),
    ]
    if side_wall:
        prims.append(Rect(0, 6.0, -1.0, -14.0, 14.0, 0.0, 7.0, (0.50, 0.50, 0.52)))
    prims += [
        # elevated chassis (ground clearance 0.11 m), opaque cabin, glass canopy
        Box((-0.90, -2.10, 0.11), (0.90, 2.10, 0.52), (0.62, 0.62, 0.64)),
        Box((-0.78, 0.05, 0.52), (0.78, 1.55, 1.05), (0.62, 0.62, 0.64)),
        Box((-0.74, -1.20, 0.52), (0.74, 0.05, 1.12), (0.50, 0.60, 0.70), opaque=False),
        # four wheels on the floor
        Box((-0.96, -1.55, 0.0), (-0.70, -1.05, 0.66), (0.16, 0.16, 0.17)),
        Box((0.70, -1.55, 0.0), (0.96, -1.05, 0.66), (0.16, 0.16, 0.17)),
        Box((-0.96, 1.00, 0.0), (-0.70, 1.50, 0.66), (0.16, 0.16, 0.17)),
        Box((0.70, 1.00, 0.0), (0.96, 1.50, 0.66), (0.16, 0.16, 0.17)),
        # smooth-shaded low-poly prism (terminator reference) and a 3.2 m light stand
        Prism(1.90, 3.20, 0.62, 0.0, 1.45, 14, (0.72, 0.62, 0.50)),
        Box((-2.66, 2.54, 0.0), (-2.54, 2.66, 3.20), (0.30, 0.30, 0.32)),
    ]
    return prims


def trace(prims, o, d, tmin, tmax, mode):
    """Closest hit. mode: "all" = every visible surface (TraceSceneClosest),
    "casters" = CastShadows instances incl. glass (TraceSceneMatCapShadowDistance),
    "opaque" = CastShadows + opaque only (TraceSceneAnyHit)."""
    best = None
    for prim in prims:
        if mode == "casters" and not prim.casts:
            continue
        if mode == "opaque" and (not prim.casts or not prim.opaque):
            continue
        h = prim.hit(o, d, tmin, tmax)
        if h is not None and (best is None or h[0] < best[0]):
            best = (h[0], h[1], h[2], prim)
    return best


# ---------------------------------------------------------------- shader math: BEFORE (82be297)
def shadow_before(prims, p, g, s, key_world, has_sun, sun_dir, mode):
    if mode == 0:
        return 1.0
    ldir = sun_dir if has_sun else key_world
    if dot(s, ldir) <= -0.04:
        return 0.0
    o = add(p, g, 0.006)
    if mode == 1:
        return 0.0 if trace(prims, o, ldir, 0.004, 250.0, "opaque") else 1.0
    up_ref = (0.0, 0.0, 1.0) if abs(ldir[2]) < 0.99 else (1.0, 0.0, 0.0)
    t, b = norm(cross(up_ref, ldir)), cross(ldir, norm(cross(up_ref, ldir)))
    cone = 0.022
    vis = 0.0
    for sx, sy in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
        d = norm((ldir[0] + (t[0] * sx + b[0] * sy) * cone,
                  ldir[1] + (t[1] * sx + b[1] * sy) * cone,
                  ldir[2] + (t[2] * sx + b[2] * sy) * cone))
        vis += 0.0 if trace(prims, o, d, 0.004, 250.0, "opaque") else 0.25
    return vis


def cavity_before(prims, p, g, s, strength):
    n = s
    up_ref = (0.0, 0.0, 1.0) if abs(n[2]) < 0.99 else (1.0, 0.0, 0.0)
    t = norm(cross(up_ref, n))
    b = cross(n, t)
    o = add(p, g, 0.005)
    c45 = 0.70710678
    unoccluded = 0.0
    for sx, sy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        d = (n[0] * c45 + (t[0] * sx + b[0] * sy) * c45,
             n[1] * c45 + (t[1] * sx + b[1] * sy) * c45,
             n[2] * c45 + (t[2] * sx + b[2] * sy) * c45)
        unoccluded += 0.0 if trace(prims, o, d, 0.004, 0.55, "opaque") else 1.0
    tight = 0.35 if trace(prims, o, n, 0.004, 0.18, "opaque") else 1.0
    crevice_vis = (unoccluded * 0.25) * tight
    ridge = sat(1.0 - dot(g, n))
    k = sat(0.68 * strength)
    v = (1.0 - k) + crevice_vis * k + ridge * (0.16 * strength)
    return max(0.15, min(1.30, v))


# ---------------------------------------------------------------- shader math: AFTER (fix)
VIEWKEY_REACH = 3.5
VIEWKEY_FADE = 1.8
CREVICE_REACH = 0.30
CONTACT_REACH = 0.16


def matcap_shadow_tap(prims, o, d, reach, fade_start):
    """SampleMatCapShadowTap: TraceSceneMatCapShadowDistance + smoothstep."""
    hit = trace(prims, o, d, 0.004, reach, "casters")
    if hit is None:
        return 1.0
    return smoothstep(fade_start, reach, hit[0]) if fade_start > 0.0 else 0.0


def shadow_after(prims, p, g, s, key_world, has_sun, sun_dir, mode):
    if mode == 0:
        return 1.0
    ldir = sun_dir if has_sun else key_world
    if dot(s, ldir) <= -0.04:
        return 0.0
    geo_term = sat(dot(g, ldir) * 8.0)
    if geo_term <= 0.0:
        return 0.0
    reach = 250.0 if has_sun else VIEWKEY_REACH
    fade = 0.0 if has_sun else VIEWKEY_FADE
    o = add(p, g, 0.006)
    if mode == 1:
        return matcap_shadow_tap(prims, o, ldir, reach, fade) * geo_term
    up_ref = (0.0, 0.0, 1.0) if abs(ldir[2]) < 0.99 else (1.0, 0.0, 0.0)
    t = norm(cross(up_ref, ldir))
    b = cross(ldir, t)
    cone = 0.022
    vis = 0.0
    for sx, sy in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
        d = norm((ldir[0] + (t[0] * sx + b[0] * sy) * cone,
                  ldir[1] + (t[1] * sx + b[1] * sy) * cone,
                  ldir[2] + (t[2] * sx + b[2] * sy) * cone))
        vis += matcap_shadow_tap(prims, o, d, reach, fade) * 0.25
    return vis * geo_term


def cavity_ray(prims, o, d, g, reach):
    safe = norm(add(d, g, max(0.0, 0.25 - dot(d, g))))
    hit = trace(prims, o, safe, 0.004, reach, "all")
    if hit is None:
        return 0.0
    return sat(1.0 - hit[0] / reach)


def cavity_after(prims, p, g, s, strength):
    n = s
    up_ref = (0.0, 0.0, 1.0) if abs(n[2]) < 0.99 else (1.0, 0.0, 0.0)
    t = norm(cross(up_ref, n))
    b = cross(n, t)
    o = add(p, g, 0.005)
    c45 = 0.70710678
    occlusion = 0.0
    for sx, sy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        d = (n[0] * c45 + (t[0] * sx + b[0] * sy) * c45,
             n[1] * c45 + (t[1] * sx + b[1] * sy) * c45,
             n[2] * c45 + (t[2] * sx + b[2] * sy) * c45)
        occlusion += cavity_ray(prims, o, d, g, CREVICE_REACH)
    contact = cavity_ray(prims, o, n, g, CONTACT_REACH)
    crevice_vis = (1.0 - occlusion * 0.25) * (1.0 - contact)
    ridge = sat(1.0 - dot(g, n))
    k = sat(0.68 * strength)
    v = (1.0 - k) + crevice_vis * k + ridge * (0.16 * strength)
    return max(0.15, min(1.30, v))


# ---------------------------------------------------------------- MatCap surface
def shade(base, n, sun_vis, cavity, cam_r, cam_u, cam_f):
    vn = norm((dot(n, cam_r), dot(n, cam_u), max(0.0, dot(n, (-cam_f[0], -cam_f[1], -cam_f[2])))))
    key_dir = norm((0.42, 0.62, 0.66))
    fill_dir = norm((-0.68, 0.25, 0.68))
    rim_dir = norm((0.0, 0.85, 0.52))
    rough, metal, rim_boost = 0.55, 0.0, 0.35
    key_diff = max(0.0, dot(vn, key_dir)) * (0.28 + 0.72 * sun_vis)
    fill_diff = max(0.0, dot(vn, fill_dir))
    rim_glow = (sat(1.0 - vn[2]) ** 2.6) * (0.35 + 0.65 * max(0.0, dot(vn, rim_dir))) * (rim_boost / 0.35)
    spec_pow = 96.0 + (6.0 - 96.0) * rough
    half = norm((key_dir[0], key_dir[1], key_dir[2] + 1.0))
    key_spec = (max(0.0, dot(vn, half)) ** spec_pow) * (0.22 + 0.78 * sun_vis)
    spec_gain = 1.45 + (0.18 - 1.45) * sat(rough)
    light_sum = 0.14 + 0.88 * key_diff + 0.34 * fill_diff
    out = []
    for i in range(3):
        v = base[i] * (light_sum * (1.0 - metal * 0.78) + key_spec * spec_gain * metal)
        v += key_spec * spec_gain * (1.0 - metal)
        v += (0.26, 0.28, 0.32)[i] * rim_glow
        out.append(v * cavity)
    return out


def to_srgb8(v):
    v = sat(v)
    return int(round(255.0 * (v ** (1.0 / 2.2))))


# ---------------------------------------------------------------- png + tiny font
def write_png(path, width, height, rows):
    raw = b"".join(b"\x00" + bytes(r) for r in rows)

    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    with open(path, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n")
        f.write(chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0)))
        f.write(chunk(b"IDAT", zlib.compress(raw, 9)))
        f.write(chunk(b"IEND", b""))


FONT = {
    "A": "010101111101101", "B": "110101110101110", "C": "011100100100011", "D": "110101101101110",
    "E": "111100110100111", "F": "111100110100100", "G": "011100101101011", "H": "101101111101101",
    "I": "111010010010111", "J": "001001001101010", "K": "101101110101101", "L": "100100100100111",
    "M": "101111111101101", "N": "110101101101101", "O": "010101101101010", "P": "110101110100100",
    "Q": "010101101110011", "R": "110101110101101", "S": "011100010001110", "T": "111010010010010",
    "U": "101101101101111", "V": "101101101101010", "W": "101101111111101", "X": "101101010101101",
    "Y": "101101010010010", "Z": "111001010100111",
    "0": "111101101101111", "1": "010110010010111", "2": "110001010100111", "3": "110001010001110",
    "4": "101101111001001", "5": "111100110001110", "6": "011100110101010", "7": "111001010010010",
    "8": "010101010101010", "9": "010101011001110",
    " ": "000000000000000", ".": "000000000000010", "-": "000000111000000", ":": "000010000010000",
    "/": "001001010100100", "+": "000010111010000", "(": "010100100100010", ")": "010001001001010",
    ">": "100010001010100", "=": "000111000111000", ",": "000000000010100", "_": "000000000000111",
}


def construct_text(img, width, x, y, text, scale, color):
    for ch in text.upper():
        bits = FONT.get(ch, FONT[" "])
        for row in range(5):
            for col in range(3):
                if bits[row * 3 + col] == "1":
                    for dy in range(scale):
                        for dx in range(scale):
                            px, py = x + col * scale + dx, y + row * scale + dy
                            if 0 <= py < len(img) and 0 <= px < width:
                                img[py][px * 3:px * 3 + 3] = bytes(color)
        x += 4 * scale


# ---------------------------------------------------------------- render
def render_sheet(path, title, prims, has_sun, sun_dir, after, size=(W, H), view=(-1.0, -1.0, 1.0, 1.0)):
    W, H = size
    aspect = W / H
    u0, v0, u1, v1 = view
    cam = (1.2, -4.6, 7.2)
    target = (-0.4, 0.3, 0.0)
    cam_f = norm((target[0] - cam[0], target[1] - cam[1], target[2] - cam[2]))
    cam_r = norm(cross(cam_f, (0.0, 0.0, 1.0)))
    cam_u = cross(cam_r, cam_f)
    key_dir = norm((0.42, 0.62, 0.66))
    key_world = norm((cam_r[0] * key_dir[0] + cam_u[0] * key_dir[1] - cam_f[0] * key_dir[2],
                      cam_r[1] * key_dir[0] + cam_u[1] * key_dir[1] - cam_f[1] * key_dir[2],
                      cam_r[2] * key_dir[0] + cam_u[2] * key_dir[1] - cam_f[2] * key_dir[2]))
    shadow_fn = shadow_after if after else shadow_before
    cavity_fn = cavity_after if after else cavity_before
    panels = [[bytearray() for _ in range(H)] for _ in range(4)]
    for py in range(H):
        for px in range(W):
            u_ndc = u0 + (u1 - u0) * (px + 0.5) / W
            v_ndc = v1 - (v1 - v0) * (py + 0.5) / H
            d = norm((cam_f[0] + cam_r[0] * u_ndc * TAN_HALF_FOV * aspect + cam_u[0] * v_ndc * TAN_HALF_FOV,
                      cam_f[1] + cam_r[1] * u_ndc * TAN_HALF_FOV * aspect + cam_u[1] * v_ndc * TAN_HALF_FOV,
                      cam_f[2] + cam_r[2] * u_ndc * TAN_HALF_FOV * aspect + cam_u[2] * v_ndc * TAN_HALF_FOV))
            hit = trace(prims, cam, d, 0.08, 250.0, "all")
            if hit is None:
                for i in range(4):
                    panels[i][py].extend((38, 40, 46))
                continue
            t, g, s, prim = hit
            # TraceSceneClosestCwbvh8 flips both normals toward the viewer and bends the smooth normal
            if dot(g, d) > 0.0:
                g, s = (-g[0], -g[1], -g[2]), (-s[0], -s[1], -s[2])
            facing = dot(s, (-d[0], -d[1], -d[2]))
            if facing < 0.0:
                s = norm(add(s, d, -(facing - 0.02)))
            p = add(cam, d, t)
            vis1 = shadow_fn(prims, p, g, s, key_world, has_sun, sun_dir, 1)
            vis2 = shadow_fn(prims, p, g, s, key_world, has_sun, sun_dir, 2)
            cav = cavity_fn(prims, p, g, s, 1.0)
            c1 = shade(prim.base, s, vis1, cav, cam_r, cam_u, cam_f)
            c2 = shade(prim.base, s, vis2, cav, cam_r, cam_u, cam_f)
            panels[0][py].extend(tuple(to_srgb8(v) for v in c1))
            panels[1][py].extend(tuple(to_srgb8(v) for v in c2))
            gv = int(round(255.0 * sat(vis1)))
            panels[2][py].extend((gv, gv, gv))
            gc = int(round(255.0 * sat(cav)))
            panels[3][py].extend((gc, gc, gc))
    gap, bar = 4, 18
    width = W * 2 + gap
    img = []
    for _ in range(bar):
        img.append(bytearray(bytes((18, 18, 22)) * width))
    labels = ("LIT MODE 1", "LIT MODE 2", "SHADOW VISIBILITY", "CAVITY FACTOR")
    for row_index in (0, 1):
        for py in range(H):
            img.append(panels[row_index * 2][py] + bytes((12, 12, 12)) * gap + panels[row_index * 2 + 1][py])
        for _ in range(gap):
            img.append(bytearray(bytes((12, 12, 12)) * width))
    construct_text(img, width, 6, 4, title, 2, (235, 235, 235))
    for idx, (ox, oy) in enumerate(((0, bar), (W + gap, bar), (0, bar + H + gap), (W + gap, bar + H + gap))):
        construct_text(img, width, ox + 6, oy + 6, labels[idx], 2, (255, 220, 90))
    write_png(path, width, len(img), img)
    print("wrote", path)


VARIANTS = (
    # tag, title, side wall, has sun, sun direction
    ("viewkey", "VIEW-SPACE KEY - NO SHADOW-CASTING ENCLOSURE (LOBBY 1)", False, False, (0.0, 0.0, 1.0)),
    ("viewkeywall", "VIEW-SPACE KEY - SHADOW-CASTING SIDE WALL", True, False, (0.0, 0.0, 1.0)),
    ("sun", "SUN KEY - CRISP SUN SHADOW (LOBBY 3/4)", False, True, norm((-0.52, 0.56, 0.64))),
)

def main(argv: list[str] | None = None) -> None:
    global CREVICE_REACH, CONTACT_REACH
    parser = argparse.ArgumentParser(description="MatCap shadow + cavity CPU reference sheets")
    parser.add_argument("variants", nargs="*", help="viewkey | viewkeywall | sun (default: all)")
    parser.add_argument("--size", default=f"{W}x{H}", help="panel size, e.g. 480x304")
    parser.add_argument("--view", default="-1,-1,1,1", help="NDC rectangle u0,v0,u1,v1")
    parser.add_argument("--suffix", default="", help="file name suffix")
    parser.add_argument("--crevice", type=float, default=None, help="override AFTER crevice reach [m]")
    parser.add_argument("--contact", type=float, default=None, help="override AFTER contact reach [m]")
    parser.add_argument("--out", default=str(DEFAULT_OUT), help="output directory")
    parser.add_argument("--after", action="store_true", help="render the AFTER sheets only")
    parser.add_argument("--before", action="store_true", help="render the BEFORE sheets only")
    args = parser.parse_args(argv)
    if args.crevice is not None:
        CREVICE_REACH = args.crevice
    if args.contact is not None:
        CONTACT_REACH = args.contact
    size = tuple(int(x) for x in args.size.split("x"))
    view = tuple(float(x) for x in args.view.split(","))
    out = pathlib.Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    targets = (False, True)
    if args.after:
        targets = (True,)
    elif args.before:
        targets = (False,)
    for tag, title, side_wall, has_sun, sun_dir in VARIANTS:
        if args.variants and tag not in args.variants:
            continue
        prims = build_scene(side_wall)
        for after in targets:
            order_tag = "AFTER" if after else "BEFORE"
            render_sheet(str(out / f"matcap_{tag}_{order_tag.lower()}{args.suffix}.png"),
                         f"{order_tag} 82BE297" if not after else "AFTER FIX", prims, has_sun, sun_dir, after,
                         size=size, view=view)


if __name__ == "__main__":
    main()
