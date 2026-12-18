import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { CARDS, GOLD, GEMS, IMG } from '../data'

// ---------- image cache (only user-provided reference photos) ----------
const cache = {}
const listeners = new Set()
export function preloadImages() {
  Object.values(IMG).forEach((url) => {
    if (cache[url]) return
    const e = { img: new Image(), loaded: false }
    cache[url] = e
    e.img.onload = () => { e.loaded = true; listeners.forEach((f) => f()) }
    e.img.onerror = () => { e.loaded = true } // keep fallback, never hang
    e.img.src = url
  })
}
export function onImagesChanged(f) { listeners.add(f); return () => listeners.delete(f) }
const loadedCount = () => Object.values(cache).filter((e) => e.loaded).length

// ---------- canvas helpers ----------
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
function rrect(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y)
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r)
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath()
}
function cover(c, im, w, h) {
  const s = Math.max(w / im.width, h / im.height)
  const iw = im.width * s, ih = im.height * s
  c.drawImage(im, (w - iw) / 2, (h - ih) / 2, iw, ih)
}
function tex(c) {
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}
function goldMat(color = 0xf0bf52) {
  return new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: 0.24, envMapIntensity: 1.15 })
}

// ---------- pixel coin face ----------
function drawPixelFace(c) {
  const S = 512
  c.clearRect(0, 0, S, S)
  const g = c.createRadialGradient(S / 2, S / 2, 30, S / 2, S / 2, S / 2)
  g.addColorStop(0, '#ffe9a8'); g.addColorStop(0.7, '#e7b545'); g.addColorStop(1, '#b9852b')
  c.fillStyle = g; c.beginPath(); c.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2); c.fill()
  c.fillStyle = 'rgba(122,84,16,0.18)'
  for (let i = 0; i < 46; i++) {
    const x = 26 + ((i * 97) % 460), y = 26 + ((i * 211) % 460)
    c.fillRect(x, y, 18, 18)
  }
  const px = 34, cx = S / 2 - 2 * px, cy = S / 2 - 2 * px
  c.fillStyle = '#8a5f14'
  [[2, 0], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [1, 3], [2, 3], [3, 3], [2, 4]]
    .forEach(([i, j]) => c.fillRect(cx + i * px, cy + j * px, px - 2, px - 2))
  c.fillStyle = '#6e4a0e'; c.textAlign = 'center'
  c.font = '700 30px Inter, sans-serif'; c.fillText('PIXEL COIN', S / 2, 88)
  c.font = '700 46px "Space Grotesk Variable", Inter, sans-serif'; c.fillText('1 PC', S / 2, S - 74)
  c.font = '500 20px Inter, sans-serif'; c.fillText('100 GRAIN UNITS', S / 2, S - 40)
}

// ---------- photo coin face (reference photo inset in gold ring) ----------
function drawPhotoCoin(c, url) {
  const S = 512
  c.clearRect(0, 0, S, S)
  const g = c.createRadialGradient(S / 2, S / 2, 30, S / 2, S / 2, S / 2)
  g.addColorStop(0, '#ffe9a8'); g.addColorStop(1, '#b9852b')
  c.fillStyle = g; c.beginPath(); c.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2); c.fill()
  c.strokeStyle = 'rgba(110,74,14,0.55)'; c.lineWidth = 4; c.setLineDash([6, 10])
  c.beginPath(); c.arc(S / 2, S / 2, S / 2 - 58, 0, Math.PI * 2); c.stroke(); c.setLineDash([])
  const e = cache[url]
  c.save(); c.beginPath(); c.arc(S / 2, S / 2, S / 2 - 82, 0, Math.PI * 2); c.clip()
  if (e && e.loaded) cover(c, e.img, S, S)
  else {
    c.fillStyle = '#171207'; c.fillRect(0, 0, S, S)
    c.fillStyle = '#c8973b'; c.font = '600 26px Inter, sans-serif'; c.textAlign = 'center'
    c.fillText('FRONTIER', S / 2, S / 2)
  }
  c.restore()
}

// ---------- hex token face ----------
function hexPath(c, cx, cy, r) {
  c.beginPath()
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 6 + (i * Math.PI) / 3
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r
    i ? c.lineTo(x, y) : c.moveTo(x, y)
  }
  c.closePath()
}
function drawHexFace(c, url) {
  const S = 512
  c.clearRect(0, 0, S, S)
  hexPath(c, S / 2, S / 2, S / 2 - 4); c.fillStyle = '#c3c9d2'; c.fill()
  const e = cache[url]
  c.save(); hexPath(c, S / 2, S / 2, S / 2 - 42); c.clip()
  if (e && e.loaded) cover(c, e.img, S, S)
  else { c.fillStyle = '#3a3f47'; c.fillRect(0, 0, S, S) }
  c.restore()
  hexPath(c, S / 2, S / 2, S / 2 - 42); c.strokeStyle = 'rgba(90,96,106,0.8)'; c.lineWidth = 3; c.stroke()
}

// ---------- card face (reference photo as printed face) ----------
function drawCardFace(c, def, front) {
  const W = 1024, H = 640
  c.clearRect(0, 0, W, H)
  if (!front) {
    const g = c.createLinearGradient(0, 0, W, H)
    g.addColorStop(0, '#101116'); g.addColorStop(1, '#1c1e26')
    c.fillStyle = g; c.fillRect(0, 0, W, H)
    c.strokeStyle = 'rgba(255,255,255,0.14)'; c.lineWidth = 3
    rrect(c, 18, 18, W - 36, H - 36, 40); c.stroke()
    c.fillStyle = 'rgba(255,255,255,0.88)'; c.font = '700 46px Inter, sans-serif'; c.textAlign = 'center'
    c.fillText('F R O N T I E R', W / 2, H / 2 - 6)
    c.fillStyle = def.accent; c.font = '600 26px Inter, sans-serif'
    c.fillText(`${def.name.toUpperCase()}  ·  WEALTH CARD`, W / 2, H / 2 + 42)
    c.textAlign = 'left'
    return
  }
  rrect(c, 0, 0, W, H, 56); c.save(); c.clip()
  const g = c.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, def.accent); g.addColorStop(1, '#0a0b0e')
  c.fillStyle = g; c.fillRect(0, 0, W, H)
  const e = cache[def.img]
  if (e && e.loaded) cover(c, e.img, W, H)
  const v = c.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.75)
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.42)')
  c.fillStyle = v; c.fillRect(0, 0, W, H)
  c.restore()
  c.fillStyle = 'rgba(0,0,0,0.5)'; rrect(c, 20, 24, 240, 46, 23); c.fill()
  c.fillStyle = '#fff'; c.font = '700 28px Inter, sans-serif'; c.fillText(def.name, 40, 56)
  c.fillStyle = def.accent; rrect(c, 20, H - 48, 150, 10, 5); c.fill()
  c.fillStyle = 'rgba(255,255,255,0.75)'; c.font = '600 20px Inter, sans-serif'; c.textAlign = 'right'
  c.fillText('FRONTIER · 5402', W - 28, H - 32); c.textAlign = 'left'
}

export function makeCard(def) {
  const W = 8.56, H = 5.4, D = 0.3
  const g = new THREE.Group()
  const body = new THREE.Mesh(
    new RoundedBoxGeometry(W, H, D, 3, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x14151a, metalness: 0.8, roughness: 0.35 })
  )
  const fc = cv(1024, 640); drawCardFace(fc.getContext('2d'), def, true)
  const bc = cv(1024, 640); drawCardFace(bc.getContext('2d'), def, false)
  const mat = (c) => new THREE.MeshStandardMaterial({
    map: tex(c), roughness: 0.42, metalness: 0.15,
    emissive: 0xffffff, emissiveMap: tex(c), emissiveIntensity: 0.22,
  })
  const front = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.99, H * 0.99), mat(fc))
  front.position.z = D / 2 + 0.006
  const back = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.99, H * 0.99), mat(bc))
  back.rotation.y = Math.PI
  back.position.z = -(D / 2 + 0.006)
  g.add(body, front, back)
  g.traverse((o) => { if (o.isMesh) o.castShadow = true })
  return g
}

// ---------- coins ----------
export function makeCoin({ r = 1, h = 0.14, face = 'pixel', img = null, side = 0xd9a53a } = {}) {
  const geo = new THREE.CylinderGeometry(r, r, h, 64)
  const c1 = cv(512, 512)
  const x1 = c1.getContext('2d')
  face === 'pixel' ? drawPixelFace(x1) : drawPhotoCoin(x1, img)
  const c2 = cv(512, 512); drawPixelFace(c2.getContext('2d'))
  const sideM = new THREE.MeshStandardMaterial({ color: side, metalness: 1, roughness: 0.3 })
  const faceM = new THREE.MeshStandardMaterial({ map: tex(c1), metalness: 0.85, roughness: 0.3, envMapIntensity: 0.9 })
  const botM = new THREE.MeshStandardMaterial({ map: tex(c2), metalness: 0.85, roughness: 0.3 })
  const m = new THREE.Mesh(geo, [sideM, faceM, botM])
  m.rotation.x = Math.PI / 2
  m.castShadow = true
  return m
}

export function makeHexToken() {
  const geo = new THREE.CylinderGeometry(0.95, 0.95, 0.16, 6)
  const c = cv(512, 512); drawHexFace(c.getContext('2d'), IMG.hextoken)
  const top = new THREE.MeshStandardMaterial({ map: tex(c), metalness: 0.7, roughness: 0.35 })
  const side = new THREE.MeshStandardMaterial({ color: 0xb8bec8, metalness: 0.9, roughness: 0.3 })
  const m = new THREE.Mesh(geo, [side, top, top])
  m.rotation.x = Math.PI / 2
  m.castShadow = true
  return m
}

// ---------- gold bars ----------
export function makeBar(def) {
  const s = Math.cbrt(def.g / 20)
  const w = 2.35 * s, h = 0.8 * s, d = 1.1 * s
  const g = new THREE.Group()
  const body = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(0.1, h / 3)), goldMat())
  body.castShadow = true
  g.add(body)
  const c = cv(512, 256); const x = c.getContext('2d')
  x.clearRect(0, 0, 512, 256)
  x.fillStyle = 'rgba(120,80,15,0.88)'; x.textAlign = 'center'
  x.font = '700 46px Inter, sans-serif'; x.fillText(def.mint.toUpperCase(), 256, 104)
  x.font = '600 34px Inter, sans-serif'; x.fillText(`${def.g}g · 999.9 FINE`, 256, 164)
  x.strokeStyle = 'rgba(120,80,15,0.6)'; x.lineWidth = 3
  rrect(x, 26, 26, 460, 204, 18); x.stroke()
  const p = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.86, d * 0.7),
    new THREE.MeshStandardMaterial({ map: tex(c), transparent: true, metalness: 0.9, roughness: 0.35 })
  )
  p.rotation.x = -Math.PI / 2
  p.position.y = h / 2 + 0.005
  g.add(p)
  g.position.y = h / 2
  return g
}

// ---------- gems ----------
function brilliant(r, mat) {
  const g = new THREE.Group()
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.52, r, r * 0.42, 8, 1), mat)
  crown.position.y = r * 0.21
  const pav = new THREE.Mesh(new THREE.ConeGeometry(r, r * 0.95, 8), mat)
  pav.rotation.x = Math.PI
  pav.position.y = -r * 0.475
  g.add(crown, pav)
  g.traverse((o) => { if (o.isMesh) o.castShadow = true })
  return g
}
export function makeGem(id) {
  const G = GEMS[id]
  const phys = (o) => new THREE.MeshPhysicalMaterial({ color: G.color, envMapIntensity: 1.25, ...o })
  let m
  if (id === 'jade') {
    const shape = new THREE.Shape(); shape.absarc(0, 0, 0.95, 0, Math.PI * 2)
    const hole = new THREE.Path(); hole.absarc(0, 0, 0.26, 0, Math.PI * 2, true)
    shape.holes.push(hole)
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.24, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3, curveSegments: 48 })
    geo.center()
    m = new THREE.Mesh(geo, phys({ transmission: 0.3, roughness: 0.12, thickness: 0.6 }))
  } else if (id === 'amber') {
    m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 0), phys({ transmission: 0.55, roughness: 0.1, thickness: 1, flatShading: true }))
  } else if (id === 'ruby') {
    m = brilliant(0.72, phys({ transmission: 0.45, roughness: 0.05, thickness: 1, flatShading: true }))
  } else if (id === 'sapphire') {
    m = new THREE.Mesh(new RoundedBoxGeometry(1.25, 0.95, 0.5, 2, 0.1), phys({ transmission: 0.5, roughness: 0.08, thickness: 1 }))
  } else if (id === 'emerald') {
    m = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), phys({ transmission: 0.4, roughness: 0.07, thickness: 1, flatShading: true }))
  } else if (id === 'opal') {
    m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8, 0), phys({ transmission: 0.45, roughness: 0.15, thickness: 0.8, iridescence: 1, iridescenceIOR: 1.6, flatShading: true }))
  } else {
    m = brilliant(0.78, phys({ color: 0xffffff, transmission: 0.95, roughness: 0, thickness: 1, ior: 2.4, iridescence: 0.4, flatShading: true }))
  }
  if (m.isMesh) m.castShadow = true
  return m
}

// ---------- vehicles (procedural side-profile extrusions) ----------
function profile(style) {
  const P = {
    street: [[0, .28], [0, .6], [.5, .66], [.8, .7], [1.2, .98], [1.7, 1.08], [2.3, 1.1], [2.7, .9], [3.2, .74], [3.9, .66], [4.15, .5], [4.15, .28]],
    gt: [[0, .26], [0, .55], [.4, .6], [.9, .64], [1.35, .95], [1.9, 1.05], [2.5, 1.04], [2.95, .86], [3.5, .7], [4.1, .6], [4.2, .42], [4.2, .26]],
    coupe: [[0, .26], [0, .58], [.5, .62], [1.05, .66], [1.5, .96], [2.05, 1.06], [2.6, 1.02], [3.05, .82], [3.6, .68], [4.15, .58], [4.15, .26]],
    muscle: [[0, .3], [0, .7], [.6, .76], [1.1, .8], [1.5, 1.05], [2.3, 1.1], [2.8, .95], [3.4, .8], [4.1, .72], [4.2, .5], [4.2, .3]],
    hyper: [[0, .24], [0, .5], [.35, .54], [.8, .58], [1.3, .86], [1.9, .96], [2.6, .94], [3.1, .78], [3.7, .64], [4.3, .54], [4.35, .4], [4.35, .24]],
    ski: [[0, .14], [0, .26], [.5, .3], [1.4, .42], [2.4, .46], [3.4, .4], [4.2, .3], [4.6, .24], [4.6, .14]],
  }[style]
  const sh = new THREE.Shape()
  sh.moveTo(P[0][0], P[0][1])
  P.slice(1).forEach((p) => sh.lineTo(p[0], p[1]))
  sh.closePath()
  return { sh, L: P[P.length - 1][0] }
}

export function makeVehicle(v) {
  const g = new THREE.Group()
  const { sh, L } = profile(v.style)
  const width = v.style === 'ski' ? 0.62 : 1.5
  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(sh, { depth: width, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 2, steps: 1 }),
    new THREE.MeshStandardMaterial({ color: v.color, metalness: 0.85, roughness: 0.32, envMapIntensity: 1.1 })
  )
  body.position.set(-L / 2, 0, -width / 2)
  body.castShadow = true
  g.add(body)

  if (v.style === 'ski') {
    const glow = new THREE.Mesh(new THREE.BoxGeometry(L * 0.9, 0.06, 0.5),
      new THREE.MeshBasicMaterial({ color: v.color, transparent: true, opacity: 0.55 }))
    glow.position.set(0, 0.08, 0)
    const finMat = new THREE.MeshStandardMaterial({ color: 0x22252c, metalness: 0.8, roughness: 0.3 })
    const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.06), finMat)
    f1.position.set(-L * 0.28, 0.44, 0); f1.rotation.z = 0.5
    const f2 = f1.clone(); f2.position.x = L * 0.25; f2.rotation.z = -0.5
    g.add(glow, f1, f2)
  } else {
    const glass = new THREE.Mesh(
      new RoundedBoxGeometry(L * 0.36, 0.3, width * 0.88, 2, 0.1),
      new THREE.MeshPhysicalMaterial({ color: 0x9fc2d8, metalness: 0, roughness: 0.05, transmission: 0.85, thickness: 0.5 })
    )
    glass.position.set(L * 0.02, 0.94, 0)
    g.add(glass)
    const wg = new THREE.CylinderGeometry(0.3, 0.3, 0.22, 24)
    const wm = new THREE.MeshStandardMaterial({ color: 0x14151a, roughness: 0.9 })
    const rimG = new THREE.TorusGeometry(0.19, 0.045, 10, 24)
    const rimM = new THREE.MeshStandardMaterial({ color: 0xd4a437, metalness: 1, roughness: 0.3 })
    ;[L * 0.22, L * 0.78].forEach((wx) => {
      const x = wx - L / 2
      ;[-width / 2, width / 2].forEach((z) => {
        const w1 = new THREE.Mesh(wg, wm)
        w1.rotation.x = Math.PI / 2
        w1.position.set(x, 0.3, z)
        w1.castShadow = true
        const rim = new THREE.Mesh(rimG, rimM)
        rim.position.set(x, 0.3, z + Math.sign(z) * 0.02)
        g.add(w1, rim)
      })
    })
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.4),
      new THREE.MeshBasicMaterial({ color: 0xfff2c0 }))
    head.position.set(L / 2 - 0.08, 0.5, 0)
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.7),
      new THREE.MeshBasicMaterial({ color: 0xff2a2a }))
    tail.position.set(-L / 2 + 0.06, 0.5, 0)
    g.add(head, tail)
  }
  return g
}

// ---------- trophy ----------
export function makeTrophy() {
  const g = new THREE.Group()
  const mat = goldMat()
  const pts = [[.05, 0], [.62, 0], [.72, .14], [.66, .5], [.4, .86], [.2, .98], [.2, 1.0]]
    .map((p) => new THREE.Vector2(p[0], p[1]))
  const cup = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), mat)
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.3, 24), mat)
  stem.position.y = -0.15
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.46, 0.14, 48), mat)
  base.position.y = -0.35
  const hGeo = new THREE.TorusGeometry(0.3, 0.05, 10, 24, Math.PI)
  const h1 = new THREE.Mesh(hGeo, mat); h1.position.set(0.58, 0.55, 0); h1.rotation.z = -Math.PI / 2
  const h2 = new THREE.Mesh(hGeo, mat); h2.position.set(-0.58, 0.55, 0); h2.rotation.z = Math.PI / 2
  g.add(cup, stem, base, h1, h2)
  g.position.y = 1.15
  g.traverse((o) => { if (o.isMesh) o.castShadow = true })
  return g
}

// ---------- hero (wallet home) ----------
function makeHero(activeCard) {
  const g = new THREE.Group()
  const idx = Math.max(0, CARDS.findIndex((c) => c.id === activeCard))
  const act = makeCard(CARDS[idx]); act.scale.setScalar(0.5); act.position.set(0, 1.75, 0.5); act.rotation.set(-0.08, 0.3, 0)
  const prev = makeCard(CARDS[(idx + CARDS.length - 1) % CARDS.length])
  prev.scale.setScalar(0.44); prev.position.set(-1.75, 1.3, -0.35); prev.rotation.set(-0.06, -0.55, 0)
  const next = makeCard(CARDS[(idx + 1) % CARDS.length])
  next.scale.setScalar(0.44); next.position.set(1.75, 1.3, -0.35); next.rotation.set(-0.06, 0.55, 0)
  const coins = new THREE.Group()
  for (let i = 0; i < 4; i++) {
    const c = makeCoin({ r: 0.55, h: 0.1 })
    c.position.y = i * 0.115
    coins.add(c)
  }
  coins.position.set(-2.7, 0.62, -0.6)
  const spin = makeCoin({ r: 0.55, h: 0.1 }); spin.position.set(-2.7, 1.55, -0.6)
  const bar = makeBar(GOLD['aurex-20g']); bar.scale.setScalar(0.85); bar.position.set(2.45, 0, -0.45); bar.rotation.y = -0.5
  const jg = makeGem('jade'); jg.scale.setScalar(0.5); jg.position.set(-1.25, 0.5, 0.85)
  const ag = makeGem('amber'); ag.scale.setScalar(0.5); ag.position.set(1.3, 0.5, 0.8)
  g.add(act, prev, next, coins, spin, bar, jg, ag)
  return {
    g,
    anims: [
      { o: act, f: 'bob', base: 1.75, amp: 0.06 },
      { o: prev, f: 'bob', base: 1.3, amp: 0.05, ph: 1.2 },
      { o: next, f: 'bob', base: 1.3, amp: 0.05, ph: 2.1 },
      { o: spin, f: 'spin', s: 1.5 },
      { o: spin, f: 'bob', base: 1.55, amp: 0.08 },
      { o: coins, f: 'spin', s: 0.5 },
      { o: jg, f: 'spin', s: 1 },
      { o: ag, f: 'spin', s: 0.8, ph: 1 },
      { o: bar, f: 'bob', base: 0, amp: 0.03 },
    ],
  }
}

// ---------- scene application ----------
export class SceneApp {
  constructor(canvas) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.05
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0x07070a)
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)
    this.camera.position.set(0, 2.7, 9.6)
    const pmrem = new THREE.PMREMGenerator(this.renderer)
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    pmrem.dispose()

    const key = new THREE.DirectionalLight(0xffffff, 2.6)
    key.position.set(4, 7, 4)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    key.shadow.camera.left = -6; key.shadow.camera.right = 6
    key.shadow.camera.top = 6; key.shadow.camera.bottom = -6
    const fill = new THREE.DirectionalLight(0x88aaff, 0.5)
    fill.position.set(-5, 3, -4)
    const amb = new THREE.AmbientLight(0x404050, 0.5)
    this.scene.add(key, fill, amb)

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(9, 64),
      new THREE.MeshStandardMaterial({ color: 0x0b0c10, roughness: 0.95, metalness: 0.1 })
    )
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.015, 8, 128),
      new THREE.MeshBasicMaterial({ color: 0xd4a437, transparent: true, opacity: 0.5 }))
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.008, 8, 128),
      new THREE.MeshBasicMaterial({ color: 0x3a3f4a, transparent: true, opacity: 0.5 }))
    ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.01
    this.scene.add(ground, ring, ring2)

    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.08
    this.controls.enablePan = false
    this.controls.minDistance = 4
    this.controls.maxDistance = 16
    this.controls.minPolarAngle = 0.35
    this.controls.maxPolarAngle = 1.48
    this.controls.autoRotate = true
    this.controls.autoRotateSpeed = 0.6
    this.controls.target.set(0, 1.2, 0)

    this.group = null
    this.anims = []
    this.t = 0
    this.intro = 1
    this.targetY = 1.2
    this.clock = new THREE.Clock()
    this.raf = 0
    this.alive = true

    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(canvas.parentElement)
    this.resize()

    this.unsub = onImagesChanged(() => {
      if (this.alive && this.sceneSpec) this.setScene(this.sceneSpec)
    })
    this._lastLoaded = loadedCount()
    this.unsubLoaded = onImagesChanged(() => {
      if (loadedCount() !== this._lastLoaded) { this._lastLoaded = loadedCount(); this._imgDirty = true }
    })

    const loop = () => {
      if (!this.alive) return
      this.raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, this.clock.getDelta())
      this.t += dt
      if (this._imgDirty) { this._imgDirty = false; if (this.sceneSpec) this.setScene(this.sceneSpec) }
      this.controls.update()
      for (const a of this.anims) {
        if (a.f === 'spin') a.o.rotation.y += dt * (a.s || 1)
        if (a.f === 'bob') a.o.position.y = (a.base ?? 0) + Math.sin(this.t * 1.1 + (a.ph || 0)) * (a.amp ?? 0.07)
      }
      if (this.group && this.intro < 1) {
        this.intro = Math.min(1, this.intro + dt * 2.5)
        const k = 1 - Math.pow(1 - this.intro, 3)
        this.group.scale.setScalar(0.7 + 0.3 * k)
      }
      this.renderer.render(this.scene, this.camera)
    }
    loop()
  }

  resize() {
    const el = this.canvas.parentElement
    if (!el) return
    const w = el.clientWidth, h = el.clientHeight
    if (w === 0 || h === 0) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  setScene(spec) {
    this.sceneSpec = spec
    if (this.group) {
      this.scene.remove(this.group)
      this.group.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose()
          ;(Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
            if (m.map) m.map.dispose()
            if (m.emissiveMap) m.emissiveMap.dispose()
            m.dispose()
          })
        }
      })
    }
    this.anims = []
    this.intro = 0
    this.targetY = 1.2
    const g = new THREE.Group()
    switch (spec.type) {
      case 'hero': {
        const h = makeHero(spec.activeCard)
        g.add(h.g)
        this.anims.push(...h.anims)
        break
      }
      case 'card': {
        const m = makeCard(spec.def)
        m.scale.setScalar(0.72)
        m.position.set(0, 1.35, 0)
        m.rotation.x = -0.1
        g.add(m)
        this.anims.push({ o: m, f: 'spin', s: 0.5 }, { o: m, f: 'bob', base: 1.35, amp: 0.06 })
        break
      }
      case 'coin': {
        const cfg = {
          pixel: { face: 'pixel', r: 1.1, h: 0.16 },
          azer: { face: 'photo', img: IMG.azer, r: 1.1, h: 0.16 },
          dynasty: { face: 'photo', img: IMG.dynasty, r: 1.1, h: 0.14 },
          banco: { face: 'photo', img: IMG.banco, r: 1.05, h: 0.16 },
        }[spec.variant] || { face: 'pixel', r: 1.1, h: 0.16 }
        const m = makeCoin(cfg)
        m.position.y = 1.3
        const stack = new THREE.Group()
        for (let i = 0; i < 3; i++) {
          const s2 = makeCoin({ ...cfg, r: cfg.r * 0.6, h: cfg.h * 0.6 })
          s2.position.y = i * (cfg.h * 0.7)
          stack.add(s2)
        }
        stack.position.set(1.9, 0.35, 0)
        g.add(m, stack)
        this.anims.push({ o: m, f: 'spin', s: 0.9 }, { o: m, f: 'bob', base: 1.3, amp: 0.07 }, { o: stack, f: 'spin', s: 0.4 })
        break
      }
      case 'hex': {
        const m = makeHexToken()
        m.position.y = 1.2
        g.add(m)
        this.anims.push({ o: m, f: 'spin', s: 0.7 }, { o: m, f: 'bob', base: 1.2, amp: 0.06 })
        break
      }
      case 'bar': {
        const holder = new THREE.Group()
        const b = makeBar(spec.def)
        const s2 = makeBar(spec.def); s2.scale.setScalar(0.68); s2.position.set(1.9, 0, 0); s2.rotation.y = 0.4
        holder.add(b, s2)
        g.add(holder)
        this.anims.push({ o: holder, f: 'spin', s: 0.35 })
        this.targetY = 0.8
        break
      }
      case 'gem': {
        const m = makeGem(spec.id)
        m.position.y = 1.15
        g.add(m)
        const pl = new THREE.PointLight(new THREE.Color(GEMS[spec.id].color), 12, 9)
        pl.position.set(1.5, 2.2, 1.5)
        g.add(pl)
        this.anims.push({ o: m, f: 'spin', s: 0.8 }, { o: m, f: 'bob', base: 1.15, amp: 0.08 })
        break
      }
      case 'vehicle': {
        const m = makeVehicle(spec.v)
        g.add(m)
        this.anims.push({ o: m, f: 'spin', s: 0.45 })
        this.targetY = 0.75
        break
      }
      case 'trophy': {
        const m = makeTrophy()
        g.add(m)
        this.anims.push({ o: m, f: 'spin', s: 0.6 }, { o: m, f: 'bob', base: 1.15, amp: 0.05 })
        break
      }
      default: break
    }
    this.group = g
    this.scene.add(g)
    this.controls.target.set(0, this.targetY, 0)
  }

  dispose() {
    this.alive = false
    cancelAnimationFrame(this.raf)
    this.ro.disconnect()
    this.unsub && this.unsub()
    this.unsubLoaded && this.unsubLoaded()
    this.controls.dispose()
    this.renderer.dispose()
  }
}
