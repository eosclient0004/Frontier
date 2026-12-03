import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  createAsphaltTextureSet,
  createStructuralSteelTextureSet,
  createConcreteTextureSet,
  createSteelCableTextureSet,
  createHighwaySignTexture,
  createRampAsphaltTexture,
  createRampSignTexture,
} from "./ProceduralTextures.js";

/*==========================================================================================================================================
  100% PROCEDURAL MEGA-SUSPENSION BRIDGE GENERATOR (LEVEL 1 ARCHITECTURE)
  - Toggleable Single-Deck / Double-Deck Suspension Design (Top Sunlit Highway + Bottom Steel-Truss Framed Tunnel Highway)
  - Segmented modular 16m deck bays (deckBays[]) with independent THREE.Groups ready for seismic sway, buckling, snapping & faults
  - Full 3D under-deck Warren stiffening truss, Art-Deco stepped steel towers with clear dual-level portals, caissons, cables & suspenders
==========================================================================================================================================*/

export const DEFAULT_BRIDGE_PARAMS = {
  mainSpan: 448,          // m between main towers (divisible by bayLength=16 -> 28 main bays)
  sideSpan: 176,          // m each side span (11 bays per side)
  approachLength: 144,    // m concrete viaduct approach on each shore (9 bays per shore)
  bayLength: 16,          // m structural module length
  deckWidth: 34,          // m total roadway + barriers width (6 highway lanes)
  walkwayWidth: 2.5,      // m pedestrian walkway cantilevered on each side
  deckClearance: 52,      // m top-deck elevation above water at towers (leaves generous clearance for double-deck!)
  deckCamber: 6.5,        // m parabolic arch rise at midspan
  towerHeight: 172,       // m total tower saddle height above water
  trussDepth: 9.8,        // m stiffening truss depth (provides ~8.1m clear headroom inside Bottom Deck!)
  doubleDeck: true,       // Toggleable Top + Bottom Deck highway!
  cableRadius: 0.56,      // m main suspension cable radius (1.12m diameter)
  paintColor: "#b83c24",  // International Orange default
  weathering: 0.35,       // 0..1 rust/wear/tire tracks
  lanesPerDirection: 3,   // 6 lanes per deck (12 total when Double Deck is ON!)
};

function normalizeGeo(raw) {
  const g = raw.index ? raw.toNonIndexed() : raw.clone();
  if (!g.getAttribute("normal")) g.computeVertexNormals();
  if (!g.getAttribute("uv")) {
    const count = g.getAttribute("position").count;
    g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  for (const attr of Object.keys(g.attributes)) {
    if (attr !== "position" && attr !== "normal" && attr !== "uv") {
      g.deleteAttribute(attr);
    }
  }
  return g;
}

function safeMerge(list) {
  const clean = list.filter(Boolean).map(normalizeGeo);
  if (!clean.length) return new THREE.BufferGeometry();
  const merged = mergeGeometries(clean, false);
  for (const g of clean) g.dispose();
  return merged;
}

function boxGeo(w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx || ry || rz) {
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz));
    g.applyMatrix4(m);
  }
  if (x || y || z) g.translate(x, y, z);
  return g;
}

function strutBetween(p1, p2, w, h) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  if (len < 1e-4) return null;
  const g = new THREE.BoxGeometry(w, h, len);
  const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.clone().normalize());
  const mat = new THREE.Matrix4().compose(mid, quat, new THREE.Vector3(1, 1, 1));
  g.applyMatrix4(mat);
  return g;
}

function createJerseyBarrierProfile(height = 1.15, baseW = 0.72, topW = 0.24) {
  const shape = new THREE.Shape();
  const hb = baseW / 2;
  const ht = topW / 2;
  shape.moveTo(-hb, 0);
  shape.lineTo(hb, 0);
  shape.lineTo(hb, 0.14);
  shape.lineTo(ht + 0.08, 0.36);
  shape.lineTo(ht, height);
  shape.lineTo(-ht, height);
  shape.lineTo(-ht - 0.08, 0.36);
  shape.lineTo(-hb, 0.14);
  shape.closePath();
  return shape;
}

// Compute exact X center of every highway lane (-3,-2,-1 = left/southbound, +1,+2,+3 = right/northbound)
export function getLaneCenterX(deckWidth, lanesPerDirection, sideSign, laneIdx) {
  const margin = 0.075 * deckWidth;
  const medianHalf = 0.032 * deckWidth;
  const usable = deckWidth * 0.5 - margin - medianHalf;
  const laneW = usable / lanesPerDirection;
  const offsetFromCenter = medianHalf + (laneIdx + 0.5) * laneW;
  return sideSign * offsetFromCenter;
}

// ── Build Reusable Modular 16m Deck Bay Geometry Set (Supports Single/Double-Deck + Vierendeel Ramp Portal Openings!) ──
function buildBayGeometryTemplates(p, effectiveTrussD, lowerDeckOffsetY, opts = {}) {
  const { openTopPlusX = false, openBottomPlusX = false } = opts;
  const L = p.bayLength;
  const W = p.deckWidth;
  const halfW = W / 2;
  const walkW = p.walkwayWidth;
  const trussX = halfW + 0.42;
  const slabThick = 0.78;

  // 1. Asphalt Roadway Slabs (Top Deck + optional Bottom Deck + Ramp Merge Aprons!)
  const asphaltParts = [];
  const topSlab = new THREE.BoxGeometry(W - 0.6, slabThick, L);
  topSlab.translate(0, -slabThick / 2, 0);
  asphaltParts.push(topSlab);
  if (openTopPlusX) {
    // Seamless asphalt throat apron bridging out to the cantilevered transfer ramp
    asphaltParts.push(boxGeo(4.8, slabThick, L, halfW + 1.85, -slabThick / 2, 0));
  }

  if (p.doubleDeck) {
    const botSlab = new THREE.BoxGeometry(W - 0.6, slabThick, L);
    botSlab.translate(0, lowerDeckOffsetY - slabThick / 2, 0);
    asphaltParts.push(botSlab);
    if (openBottomPlusX) {
      asphaltParts.push(boxGeo(4.8, slabThick, L, halfW + 1.85, lowerDeckOffsetY - slabThick / 2, 0));
    }
  }
  const asphaltGeo = safeMerge(asphaltParts);

  // 2. Concrete Elements (Top Deck & Bottom Deck Jersey Barriers + Sidewalks)
  const concreteParts = [];
  const njShape = createJerseyBarrierProfile(1.18, 0.78, 0.24);
  const outerBarrier = createJerseyBarrierProfile(1.05, 0.65, 0.26);

  // Top Deck barriers & cantilevered sidewalks
  const njTop = new THREE.ExtrudeGeometry(njShape, { depth: L, bevelEnabled: false });
  njTop.translate(0, 0, -L / 2);
  concreteParts.push(njTop);

  for (const s of [-1, 1]) {
    const skipTopEdge = s === 1 && openTopPlusX;
    if (!skipTopEdge) {
      const ob = new THREE.ExtrudeGeometry(outerBarrier, { depth: L, bevelEnabled: false });
      ob.translate(s * (halfW - 0.38), 0, -L / 2);
      concreteParts.push(ob);
      concreteParts.push(boxGeo(walkW, 0.34, L, s * (halfW + walkW / 2), 0.12, 0));
    }
  }

  // Bottom Deck barriers & emergency service curbs
  if (p.doubleDeck) {
    const njBot = new THREE.ExtrudeGeometry(njShape, { depth: L, bevelEnabled: false });
    njBot.translate(0, lowerDeckOffsetY, -L / 2);
    concreteParts.push(njBot);

    for (const s of [-1, 1]) {
      const skipBotEdge = s === 1 && openBottomPlusX;
      if (!skipBotEdge) {
        const obBot = new THREE.ExtrudeGeometry(outerBarrier, { depth: L, bevelEnabled: false });
        obBot.translate(s * (halfW - 0.38), lowerDeckOffsetY, -L / 2);
        concreteParts.push(obBot);
        concreteParts.push(boxGeo(0.7, 0.28, L, s * (halfW + 0.05), lowerDeckOffsetY + 0.14, 0));
      }
    }
  }
  const concreteGeo = safeMerge(concreteParts);

  // 3. Painted Structural Steel (Full 3D Warren Stiffening Truss, Floor Beams, Wind Cross-Bracing, Walkway Railings)
  const steelParts = [];
  const topY = -0.62;
  const botY = -effectiveTrussD;

  for (const s of [-1, 1]) {
    const x = s * trussX;
    const isPortalOpen = s === 1 && openBottomPlusX;
    const skipTopRail = s === 1 && openTopPlusX;

    // Upper & lower box chords (always continuous for structural load path!)
    steelParts.push(boxGeo(0.98, 0.88, L, x, topY, 0));
    steelParts.push(boxGeo(0.98, 0.88, L, x, botY, 0));

    // Vertical truss columns (omit center post on open Vierendeel Ramp Portal bays!)
    const postZList = isPortalOpen ? [-L / 2 + 0.38, L / 2 - 0.38] : [-L / 2 + 0.28, 0, L / 2 - 0.28];
    for (const zp of postZList) {
      const pw = isPortalOpen ? 0.96 : 0.7;
      steelParts.push(boxGeo(pw, effectiveTrussD - 0.6, 0.82, x, (topY + botY) / 2, zp));
      steelParts.push(boxGeo(1.18, 1.45, 1.6, x, topY - 0.35, zp));
      steelParts.push(boxGeo(1.18, 1.45, 1.6, x, botY + 0.35, zp));
    }

    if (isPortalOpen) {
      // Heavy reinforced Vierendeel portal lintel beam & corner haunches framing the open ramp mouth!
      steelParts.push(boxGeo(1.12, 1.35, L, x, topY - 0.6, 0));
      for (const ez of [-1, 1]) {
        const h1 = new THREE.Vector3(x, topY - 2.6, ez * (L / 2 - 0.5));
        const h2 = new THREE.Vector3(x, topY - 0.9, ez * (L / 2 - 2.6));
        steelParts.push(strutBetween(h1, h2, 0.85, 0.72));
      }
    } else {
      // Standard Warren diagonal web struts framing the panoramic side windows
      const pA = new THREE.Vector3(x, botY + 0.35, -L / 2 + 0.3);
      const pB = new THREE.Vector3(x, topY - 0.35, 0);
      const pC = new THREE.Vector3(x, botY + 0.35, L / 2 - 0.3);
      steelParts.push(strutBetween(pA, pB, 0.58, 0.54));
      steelParts.push(strutBetween(pB, pC, 0.58, 0.54));

      const diagW = p.doubleDeck ? 0.3 : 0.36;
      const pD = new THREE.Vector3(x, topY - 0.35, -L / 2 + 0.3);
      const pE = new THREE.Vector3(x, botY + 0.35, 0);
      const pF = new THREE.Vector3(x, topY - 0.35, L / 2 - 0.3);
      steelParts.push(strutBetween(pD, pE, diagW, diagW));
      steelParts.push(strutBetween(pE, pF, diagW, diagW));
    }

    // Cantilever sidewalk brackets underneath top walkways
    for (const zb of [-6, -2, 2, 6]) {
      const b1 = new THREE.Vector3(x, topY - 1.5, zb);
      const b2 = new THREE.Vector3(s * (halfW + walkW - 0.15), -0.05, zb);
      steelParts.push(strutBetween(b1, b2, 0.26, 0.28));
    }

    // Top Pedestrian Guardrail (omitted at Top Deck ramp merge portal!)
    if (!skipTopRail) {
      const railX = s * (halfW + walkW - 0.14);
      steelParts.push(boxGeo(0.16, 0.12, L, railX, 1.42, 0));
      steelParts.push(boxGeo(0.12, 0.1, L, railX, 0.42, 0));
      for (let zr = -L / 2 + 0.8; zr <= L / 2 - 0.4; zr += 1.6) {
        const isMain = Math.abs(zr % 4) < 0.9;
        steelParts.push(boxGeo(isMain ? 0.18 : 0.08, 1.25, isMain ? 0.18 : 0.08, railX, 0.84, zr));
      }
    }

    // Double-Deck Interior Safety Side-Guardrail (omitted at Bottom Deck ramp merge portal!)
    if (p.doubleDeck && !isPortalOpen) {
      steelParts.push(boxGeo(0.14, 0.26, L, s * (halfW + 0.16), lowerDeckOffsetY + 1.1, 0));
      steelParts.push(boxGeo(0.14, 0.14, L, s * (halfW + 0.16), lowerDeckOffsetY + 1.85, 0));
    }
  }

  // Transverse Floor I-Beams supporting Top Deck (forms the dramatic ribbed steel ceiling of Bottom Deck!)
  for (const zf of [-6, -2, 2, 6]) {
    steelParts.push(boxGeo(trussX * 2, 0.95, 0.44, 0, topY - 0.5, zf));
  }
  // Bottom Floor Beams supporting Lower Deck (or lower chord struts)
  const botBeamY = p.doubleDeck ? lowerDeckOffsetY - slabThick - 0.35 : botY;
  for (const zb of (p.doubleDeck ? [-6, -2, 2, 6] : [-L / 2 + 0.3, 0, L / 2 - 0.3])) {
    steelParts.push(boxGeo(trussX * 2, 0.72, 0.52, 0, botBeamY, zb));
  }

  // Horizontal Wind X-Bracing safely underneath the bottom-most floor beams
  const windY = p.doubleDeck ? botBeamY - 0.35 : botY;
  steelParts.push(strutBetween(new THREE.Vector3(-trussX, windY, -L / 2 + 0.4), new THREE.Vector3(trussX, windY, L / 2 - 0.4), 0.38, 0.32));
  steelParts.push(strutBetween(new THREE.Vector3(trussX, windY, -L / 2 + 0.4), new THREE.Vector3(-trussX, windY, L / 2 - 0.4), 0.38, 0.32));

  // Longitudinal Stringers underneath Top Deck (and Bottom Deck when enabled)
  for (const xs of [-halfW * 0.66, -halfW * 0.33, 0, halfW * 0.33, halfW * 0.66]) {
    steelParts.push(boxGeo(0.32, 0.68, L, xs, topY - 0.42, 0));
    if (p.doubleDeck) {
      steelParts.push(boxGeo(0.32, 0.62, L, xs, botBeamY, 0));
    }
  }

  const steelGeo = safeMerge(steelParts);

  // 4. Dark Hardware (Expansion Joint Plates on both decks, Suspender Clevis Anchors, Catwalk)
  const darkParts = [];
  darkParts.push(boxGeo(W - 0.5, 0.06, 0.42, 0, 0.02, L / 2 - 0.21));
  if (p.doubleDeck) {
    darkParts.push(boxGeo(W - 0.5, 0.06, 0.42, 0, lowerDeckOffsetY + 0.02, L / 2 - 0.21));
    // Overhead cable trays & ventilation conduits tucked cleanly under the upper deck ceiling
    for (const xc of [-halfW * 0.76, halfW * 0.76]) {
      darkParts.push(boxGeo(0.55, 0.32, L, xc, topY - 1.12, 0));
    }
  } else {
    darkParts.push(boxGeo(2.1, 0.14, L, 0, botY + 0.38, 0));
  }
  for (const s of [-1, 1]) {
    darkParts.push(boxGeo(0.75, 0.75, 1.1, s * (halfW + 1.05), topY + 0.35, 0));
  }
  const darkGeo = safeMerge(darkParts);

  // 5. Lower-Deck Overhead Tunnel LED Light Bars (only when doubleDeck = true)
  let lowerLightGeo = null;
  if (p.doubleDeck) {
    const lightParts = [];
    for (const xl of [-halfW * 0.5, halfW * 0.5]) {
      for (const zl of [-4, 4]) {
        lightParts.push(boxGeo(2.6, 0.18, 0.42, xl, topY - 1.06, zl));
      }
    }
    lowerLightGeo = safeMerge(lightParts);
  }

  return { asphaltGeo, concreteGeo, steelGeo, darkGeo, lowerLightGeo };
}

// ── Build Monumental Stepped Art-Deco Suspension Tower (Open Dual-Deck Roadway Portals!) ──
function buildSuspensionTower(zPos, p, effectiveTrussD, mats) {
  const group = new THREE.Group();
  group.position.set(0, 0, zPos);

  const legX = p.deckWidth / 2 + 1.15;
  const pierTopY = 14;
  const towerTopY = p.towerHeight;
  const deckY = p.deckClearance;

  // 1. Concrete Marine Pier & Submerged Caisson with Cutwater Noses
  const pierParts = [];
  pierParts.push(boxGeo(legX * 2 + 16, 22, 18, 0, -4, 0));
  pierParts.push(boxGeo(legX * 2 + 12, 12, 14, 0, 8, 0));
  for (const s of [-1, 1]) {
    const prow = new THREE.CylinderGeometry(7.2, 8.6, 24, 6);
    prow.translate(s * (legX + 7.2), -2, 0);
    pierParts.push(prow);
    pierParts.push(boxGeo(10.8, 4.5, 12.2, s * legX, pierTopY + 1.8, 0));
  }
  const pierMesh = new THREE.Mesh(safeMerge(pierParts), mats.tideConcrete);
  pierMesh.castShadow = true;
  pierMesh.receiveShadow = true;
  group.add(pierMesh);

  // Protective marine fender collar right at waterline
  const fenderParts = [];
  fenderParts.push(boxGeo(legX * 2 + 17.6, 2.8, 19.2, 0, 1.9, 0));
  for (const s of [-1, 1]) {
    const fc = new THREE.CylinderGeometry(8.2, 8.2, 2.8, 6);
    fc.translate(s * (legX + 7.2), 1.9, 0);
    fenderParts.push(fc);
  }
  const fenderMesh = new THREE.Mesh(safeMerge(fenderParts), mats.fenderDark);
  fenderMesh.receiveShadow = true;
  group.add(fenderMesh);

  // 2. Stepped Art-Deco Twin Steel Tower Legs + Cross-Struts
  const steelParts = [];
  const baseY = pierTopY + 3.6;
  const steelH = towerTopY - baseY;

  const tiers = [
    { t0: 0.0, t1: 0.28, wx: 7.4, wz: 9.8 },
    { t0: 0.28, t1: 0.56, wx: 6.4, wz: 8.2 },
    { t0: 0.56, t1: 0.82, wx: 5.5, wz: 6.7 },
    { t0: 0.82, t1: 1.0, wx: 4.7, wz: 5.4 },
  ];

  for (const s of [-1, 1]) {
    const lx = s * legX;
    steelParts.push(boxGeo(9.2, 1.4, 11.2, lx, baseY + 0.7, 0));
    for (const tier of tiers) {
      const y0 = baseY + tier.t0 * steelH;
      const y1 = baseY + tier.t1 * steelH;
      const h = y1 - y0;
      const ym = (y0 + y1) / 2;
      steelParts.push(boxGeo(tier.wx, h, tier.wz, lx, ym, 0));
      steelParts.push(boxGeo(tier.wx + 1.05, h - 0.6, tier.wz * 0.58, lx, ym, 0));
      steelParts.push(boxGeo(tier.wx * 0.6, h - 0.6, tier.wz + 1.15, lx, ym, 0));
      steelParts.push(boxGeo(tier.wx + 1.5, 0.95, tier.wz + 1.5, lx, y1 - 0.35, 0));
    }
  }

  // Upper Portal Cross-Struts ABOVE the Top Deck
  const upperStart = deckY + 26;
  const upperEnd = towerTopY - 8;
  const portalCount = 4;
  for (let i = 0; i < portalCount; i++) {
    const f = i / (portalCount - 1);
    const py = upperStart + f * (upperEnd - upperStart);
    const strutH = 6.2 - f * 1.1;
    const strutD = 4.6 - f * 0.9;
    const spanW = legX * 2 - 4.4;

    steelParts.push(boxGeo(spanW, strutH, strutD, 0, py, 0));
    steelParts.push(boxGeo(spanW, 1.1, strutD + 0.9, 0, py + strutH * 0.45, 0));
    steelParts.push(boxGeo(spanW, 1.1, strutD + 0.9, 0, py - strutH * 0.45, 0));
    for (let rx = -spanW * 0.38; rx <= spanW * 0.38; rx += spanW * 0.19) {
      steelParts.push(boxGeo(0.75, strutH - 0.5, strutD + 0.65, rx, py, 0));
    }
    for (const s of [-1, 1]) {
      const h1 = new THREE.Vector3(s * (legX - 2.6), py - strutH * 0.5 - 5.2, 0);
      const h2 = new THREE.Vector3(s * (legX - 8.2), py - strutH * 0.3, 0);
      steelParts.push(strutBetween(h1, h2, strutD * 0.72, 2.1));
    }
  }

  // Lower Deck-Support Girder safely BELOW the Bottom Deck so BOTH decks pass cleanly through the tower!
  const deckSupportY = deckY - effectiveTrussD - 2.2;
  steelParts.push(boxGeo(legX * 2 - 4.5, 4.2, 5.2, 0, deckSupportY, 0));

  if (deckSupportY - baseY > 10) {
    const midLowY = (baseY + deckSupportY) * 0.5;
    steelParts.push(boxGeo(legX * 2 - 4.8, 2.8, 4.0, 0, midLowY, 0));
    for (const [ya, yb] of [[baseY + 2, midLowY], [midLowY, deckSupportY - 1.5]]) {
      steelParts.push(strutBetween(new THREE.Vector3(-legX + 3.2, ya, 0), new THREE.Vector3(legX - 3.2, yb, 0), 1.4, 1.6));
      steelParts.push(strutBetween(new THREE.Vector3(legX - 3.2, ya, 0), new THREE.Vector3(-legX + 3.2, yb, 0), 1.4, 1.6));
    }
  }

  const towerSteelMesh = new THREE.Mesh(safeMerge(steelParts), mats.steel);
  towerSteelMesh.castShadow = true;
  towerSteelMesh.receiveShadow = true;
  group.add(towerSteelMesh);

  // 3. Cast-Steel Main Cable Saddles & Aviation Warning Beacons
  const saddleParts = [];
  const beacons = [];
  for (const s of [-1, 1]) {
    const lx = s * legX;
    saddleParts.push(boxGeo(3.6, 2.8, 6.2, lx, towerTopY + 0.6, 0));
    const cap = new THREE.CylinderGeometry(1.7, 1.9, 6.4, 12, 1, false, 0, Math.PI);
    cap.rotateZ(Math.PI / 2);
    cap.rotateY(Math.PI / 2);
    cap.translate(lx, towerTopY + 1.8, 0);
    saddleParts.push(cap);
    saddleParts.push(boxGeo(0.22, 7.5, 0.22, lx, towerTopY + 5.6, 0));

    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), mats.beaconRed);
    beacon.position.set(lx, towerTopY + 9.4, 0);
    group.add(beacon);
    beacons.push(beacon);
  }
  const saddleMesh = new THREE.Mesh(safeMerge(saddleParts), mats.darkSteel);
  saddleMesh.castShadow = true;
  group.add(saddleMesh);

  return { group, z: zPos, beacons };
}

// ── Build Monumental Shoreline Concrete Cable Anchorage (with Open Dual-Deck Tunnel Portal!) ──
function buildAnchorage(zPos, dirSign, deckY, effectiveTrussD, p, mats) {
  const group = new THREE.Group();
  group.position.set(0, 0, zPos);

  const legX = p.deckWidth / 2 + 1.15;
  const parts = [];
  const totalH = deckY + 14;
  const underDeckY = deckY - effectiveTrussD - 1.6;

  // Lower gravity base strictly BELOW the bottom deck (never blocks traffic!)
  parts.push(boxGeo(p.deckWidth + 16, underDeckY + 14, 34, 0, (underDeckY - 14) / 2, dirSign * 14));
  // Left & Right tall cable splay pylon housings flanking the roadway cleanly
  for (const s of [-1, 1]) {
    parts.push(boxGeo(9.5, totalH + 14, 32, s * (legX + 3.4), (totalH - 14) / 2, dirSign * 14));
    parts.push(boxGeo(11.2, totalH * 0.72, 18, s * (legX + 3.6), (totalH * 0.72 - 14) / 2, dirSign * 18));
  }
  // Dramatic overhead concrete portal arch framing the Top Deck highway entrance
  parts.push(boxGeo(p.deckWidth + 16, 4.6, 8.5, 0, deckY + 11.5, dirSign * 4));

  const mesh = new THREE.Mesh(safeMerge(parts), mats.concrete);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  const portalParts = [];
  for (const s of [-1, 1]) {
    portalParts.push(boxGeo(3.2, 4.2, 2.2, s * legX, deckY + 2.5, -dirSign * 2.5));
  }
  const portalMesh = new THREE.Mesh(safeMerge(portalParts), mats.darkSteel);
  group.add(portalMesh);

  return group;
}

// ── Build Concrete Hammerhead Viaduct Piers for Approach Spans ──
function buildApproachPiers(startZ, endZ, getDeckY, effectiveTrussD, p, mats) {
  const group = new THREE.Group();
  const dir = endZ > startZ ? 1 : -1;
  const dist = Math.abs(endZ - startZ);
  const step = 36;
  const pierParts = [];

  for (let d = 32; d <= dist - 12; d += step) {
    const z = startZ + dir * d;
    const dy = getDeckY(z) - effectiveTrussD - 1.2;
    const h = dy + 16;
    for (const s of [-1, 1]) {
      const col = new THREE.CylinderGeometry(2.1, 2.8, h, 10);
      col.translate(s * (p.deckWidth * 0.34), dy - h / 2, z);
      pierParts.push(col);
    }
    pierParts.push(boxGeo(p.deckWidth + 1.5, 3.2, 4.4, 0, dy - 1.4, z));
    pierParts.push(boxGeo(p.deckWidth * 0.68 + 2, 2.4, 3.2, 0, dy * 0.45, z));
  }

  if (pierParts.length) {
    const mesh = new THREE.Mesh(safeMerge(pierParts), mats.concrete);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

// ── Build Overhead Highway Steel Gantry Sign Bridges ──
function buildHighwayGantries(zList, getDeckY, p, mats) {
  const group = new THREE.Group();
  const halfW = p.deckWidth / 2;
  const signTexA = createHighwaySignTexture({
    route: "101",
    title: p.doubleDeck ? "UPPER DECK" : "BAY CROSSING",
    subtitle: p.doubleDeck ? "6 EXPRESS LANES  ·  LOWER DECK OPEN" : "MAIN SPAN  ·  6 EXPRESS LANES",
  });
  const signTexB = createHighwaySignTexture({
    route: "01",
    title: "BAY CROSSING",
    subtitle: "WATCH FOR ROADWORK  ·  MERGE LEFT",
  });
  const signMatA = new THREE.MeshStandardMaterial({ map: signTexA, roughness: 0.42, metalness: 0.12 });
  const signMatB = new THREE.MeshStandardMaterial({ map: signTexB, roughness: 0.42, metalness: 0.12 });

  zList.forEach((z, idx) => {
    const g = new THREE.Group();
    const y = getDeckY(z);
    g.position.set(0, y, z);

    const frameParts = [];
    const h = 9.2;
    for (const s of [-1, 1]) {
      frameParts.push(boxGeo(0.55, h, 0.55, s * (halfW + 0.1), h / 2, 0));
      frameParts.push(boxGeo(0.55, h, 0.55, s * (halfW + 0.1), h / 2, 1.3));
    }
    frameParts.push(boxGeo(p.deckWidth + 0.8, 0.38, 0.38, 0, h - 0.2, 0));
    frameParts.push(boxGeo(p.deckWidth + 0.8, 0.38, 0.38, 0, h - 0.2, 1.3));
    frameParts.push(boxGeo(p.deckWidth + 0.8, 0.38, 0.38, 0, h - 1.6, 0));
    frameParts.push(boxGeo(p.deckWidth + 0.8, 0.38, 0.38, 0, h - 1.6, 1.3));

    const frameMesh = new THREE.Mesh(safeMerge(frameParts), mats.galvanized);
    frameMesh.castShadow = true;
    g.add(frameMesh);

    for (const s of [-1, 1]) {
      const sign = new THREE.Mesh(new THREE.BoxGeometry(11.5, 4.1, 0.2), idx % 2 === 0 ? signMatA : signMatB);
      sign.position.set(s * (halfW * 0.5), h - 1.1, 0.65);
      if (s < 0) sign.rotation.y = Math.PI;
      g.add(sign);
    }
    group.add(g);
  });

  return group;
}

// ── Main Entry Point: Generate Complete 100% Procedural Suspension Bridge ──
export function generateSuspensionBridge(userParams = {}) {
  const p = { ...DEFAULT_BRIDGE_PARAMS, ...userParams };
  const mainBays = Math.max(12, Math.round(p.mainSpan / p.bayLength) | 0);
  const evenMainBays = mainBays % 2 === 0 ? mainBays : mainBays + 1;
  const sideBays = Math.max(6, Math.round(p.sideSpan / p.bayLength) | 0);
  const appBays = Math.max(4, Math.round(p.approachLength / p.bayLength) | 0);

  p.mainSpan = evenMainBays * p.bayLength;
  p.sideSpan = sideBays * p.bayLength;
  p.approachLength = appBays * p.bayLength;

  // Ensure realistic truck/bus headroom when Double Deck is enabled!
  const effectiveTrussD = p.doubleDeck ? Math.max(p.trussDepth, 9.6) : p.trussDepth;
  const lowerDeckOffsetY = -(effectiveTrussD - 0.88); // ~ -8.72m below top deck surface -> ~7.0m clear headroom under I-beams!

  const halfMain = p.mainSpan / 2;
  const suspHalfLen = halfMain + p.sideSpan;
  const totalHalfLen = suspHalfLen + p.approachLength;
  const cableX = p.deckWidth / 2 + 1.15;

  function getDeckY(z, deck = "top") {
    const u = Math.min(1, Math.abs(z) / totalHalfLen);
    const crown = p.deckCamber * (1 - u * u * 1.45);
    const topY = p.deckClearance + crown;
    return deck === "bottom" && p.doubleDeck ? topY + lowerDeckOffsetY : topY;
  }
  function getDeckSlope(z) {
    const eps = 0.25;
    return (getDeckY(z + eps) - getDeckY(z - eps)) / (2 * eps);
  }

  const saddleY = p.towerHeight + 1.2;
  const midCableY = getDeckY(0) + 3.4;
  const anchorCableY = getDeckY(suspHalfLen) + 2.6;

  function getMainCableY(z) {
    const az = Math.abs(z);
    if (az <= halfMain) {
      const t = az / halfMain;
      return midCableY + (saddleY - midCableY) * (t * t);
    }
    const t = Math.min(1, (az - halfMain) / p.sideSpan);
    const linear = saddleY * (1 - t) + anchorCableY * t;
    const sag = 11.5 * Math.sin(t * Math.PI);
    return linear - sag;
  }

  // ── 100% Procedural PBR Materials ──
  const asphaltTex = createAsphaltTextureSet({ lanesPerDirection: p.lanesPerDirection, weathering: p.weathering });
  const steelTex = createStructuralSteelTextureSet({ paintColor: p.paintColor, weathering: p.weathering });
  const concreteTex = createConcreteTextureSet({ tideStain: false, weathering: p.weathering });
  const tideConcreteTex = createConcreteTextureSet({ tideStain: true, weathering: p.weathering });
  const cableTex = createSteelCableTextureSet({ paintColor: p.paintColor });

  const mats = {
    asphalt: new THREE.MeshStandardMaterial({
      map: asphaltTex.map,
      roughnessMap: asphaltTex.roughnessMap,
      bumpMap: asphaltTex.bumpMap,
      bumpScale: 0.12,
      roughness: 0.92,
      metalness: 0.05,
    }),
    steel: new THREE.MeshStandardMaterial({
      map: steelTex.map,
      roughnessMap: steelTex.roughnessMap,
      bumpMap: steelTex.bumpMap,
      bumpScale: 0.09,
      roughness: 0.56,
      metalness: 0.42,
    }),
    concrete: new THREE.MeshStandardMaterial({
      map: concreteTex.map,
      roughnessMap: concreteTex.roughnessMap,
      bumpMap: concreteTex.bumpMap,
      bumpScale: 0.14,
      roughness: 0.9,
      metalness: 0.04,
    }),
    tideConcrete: new THREE.MeshStandardMaterial({
      map: tideConcreteTex.map,
      roughnessMap: tideConcreteTex.roughnessMap,
      bumpMap: tideConcreteTex.bumpMap,
      bumpScale: 0.16,
      roughness: 0.86,
      metalness: 0.06,
    }),
    cable: new THREE.MeshStandardMaterial({
      map: cableTex.map,
      bumpMap: cableTex.bumpMap,
      bumpScale: 0.12,
      roughness: 0.44,
      metalness: 0.62,
    }),
    suspenderSteel: new THREE.MeshStandardMaterial({
      color: "#b7bec7",
      roughness: 0.34,
      metalness: 0.82,
    }),
    darkSteel: new THREE.MeshStandardMaterial({
      color: "#2b2f36",
      roughness: 0.52,
      metalness: 0.72,
    }),
    galvanized: new THREE.MeshStandardMaterial({
      color: "#8e969e",
      roughness: 0.45,
      metalness: 0.7,
    }),
    fenderDark: new THREE.MeshStandardMaterial({
      color: "#1e2022",
      roughness: 0.88,
      metalness: 0.08,
    }),
    lampGlow: new THREE.MeshStandardMaterial({
      color: "#fff5dc",
      emissive: new THREE.Color("#ffb85c"),
      emissiveIntensity: 1.6,
      roughness: 0.2,
    }),
    tunnelLight: new THREE.MeshStandardMaterial({
      color: "#fff4d8",
      emissive: new THREE.Color("#ffcf86"),
      emissiveIntensity: 2.8,
      roughness: 0.25,
    }),
    beaconRed: new THREE.MeshStandardMaterial({
      color: "#ff3b30",
      emissive: new THREE.Color("#ff2a1f"),
      emissiveIntensity: 4.0,
      roughness: 0.2,
    }),
    navGreen: new THREE.MeshStandardMaterial({
      color: "#34d399",
      emissive: new THREE.Color("#10b981"),
      emissiveIntensity: 3.5,
      roughness: 0.2,
    }),
    rampAsphalt: new THREE.MeshStandardMaterial({
      map: createRampAsphaltTexture(),
      roughness: 0.88,
      metalness: 0.06,
    }),
    rampUpGlow: new THREE.MeshStandardMaterial({
      color: "#6ee7b7",
      emissive: new THREE.Color("#10b981"),
      emissiveIntensity: 3.4,
      roughness: 0.2,
    }),
    rampDownGlow: new THREE.MeshStandardMaterial({
      color: "#7dd3fc",
      emissive: new THREE.Color("#0ea5e9"),
      emissiveIntensity: 3.4,
      roughness: 0.2,
    }),
    rampSignUp: new THREE.MeshStandardMaterial({
      map: createRampSignTexture({ direction: "up", title: "UPPER DECK", subtitle: "TRANSFER RAMP  ▲" }),
      roughness: 0.4,
      metalness: 0.1,
    }),
    rampSignDown: new THREE.MeshStandardMaterial({
      map: createRampSignTexture({ direction: "down", title: "LOWER DECK", subtitle: "TRANSFER RAMP  ▼" }),
      roughness: 0.4,
      metalness: 0.1,
    }),
  };

  const root = new THREE.Group();
  root.name = "Level1_ProceduralSuspensionBridge";

  // ── 0. Plan Parametric Inter-Deck Transfer Ramp Locations (when Double Deck = ON) ──
  const totalBays = evenMainBays + sideBays * 2 + appBays * 2;
  const startZ = -totalHalfLen + p.bayLength / 2;
  const bayZ = (idx) => startZ + idx * p.bayLength;

  // Define 4 clean non-overlapping inter-deck connector ramps along +X (2 TOP->BOTTOM, 2 BOTTOM->TOP)
  const rampSpecs = [];
  const bayPortalMap = new Map(); // bayIndex -> "openTopPlusX" | "openBottomPlusX"
  if (p.doubleDeck) {
    const southSideStart = appBays + 1;
    const mainStart = appBays + sideBays + 2;
    const mainEnd = appBays + sideBays + evenMainBays - 2;
    const northSideStart = appBays + sideBays + evenMainBays + 1;

    const spanBays = 4; // 64m smooth ramp incline (~7.8° grade) + 16m entry portal + 16m exit portal = 96m total!
    const candidates = [
      { id: "ramp-1", entryBay: southSideStart, exitBay: southSideStart + spanBays + 1, fromDeck: "top", toDeck: "bottom", label: "South Lower Ramp" },
      { id: "ramp-2", entryBay: mainStart, exitBay: mainStart + spanBays + 1, fromDeck: "bottom", toDeck: "top", label: "Main Span Upper Ramp" },
      { id: "ramp-3", entryBay: Math.max(mainStart + spanBays + 4, mainEnd - spanBays - 2), exitBay: Math.max(mainStart + spanBays + 4, mainEnd - spanBays - 2) + spanBays + 1, fromDeck: "top", toDeck: "bottom", label: "Midspan Lower Ramp" },
      { id: "ramp-4", entryBay: northSideStart, exitBay: northSideStart + spanBays + 1, fromDeck: "bottom", toDeck: "top", label: "North Upper Ramp" },
    ];

    for (const c of candidates) {
      if (c.entryBay >= 1 && c.exitBay < totalBays - 1 && c.exitBay - c.entryBay >= 4) {
        // Ensure ramp stays cleanly away from tower shafts (±halfMain)
        const zA = bayZ(c.entryBay);
        const zB = bayZ(c.exitBay);
        const crossesTower = (zA < -halfMain && zB > -halfMain) || (zA < halfMain && zB > halfMain);
        if (!crossesTower) {
          rampSpecs.push(c);
          bayPortalMap.set(c.entryBay, c.fromDeck === "top" ? "openTopPlusX" : "openBottomPlusX");
          bayPortalMap.set(c.exitBay, c.toDeck === "top" ? "openTopPlusX" : "openBottomPlusX");
        }
      }
    }
  }

  // ── 1. Modular Articulated Deck Bays (Standard + Vierendeel Ramp Portal Bays!) ──
  const bayTemplatesStd = buildBayGeometryTemplates(p, effectiveTrussD, lowerDeckOffsetY, {});
  const bayTemplatesOpenTop = p.doubleDeck
    ? buildBayGeometryTemplates(p, effectiveTrussD, lowerDeckOffsetY, { openTopPlusX: true })
    : null;
  const bayTemplatesOpenBot = p.doubleDeck
    ? buildBayGeometryTemplates(p, effectiveTrussD, lowerDeckOffsetY, { openBottomPlusX: true })
    : null;

  const deckGroup = new THREE.Group();
  deckGroup.name = "ModularDeckBays";
  const deckBays = [];

  for (let i = 0; i < totalBays; i++) {
    const z = bayZ(i);
    const y = getDeckY(z);
    const slope = getDeckSlope(z);
    const zone = Math.abs(z) <= halfMain ? "main" : Math.abs(z) <= suspHalfLen ? "side" : "approach";
    const portalType = bayPortalMap.get(i) || "standard";
    const tpl =
      portalType === "openTopPlusX"
        ? bayTemplatesOpenTop
        : portalType === "openBottomPlusX"
          ? bayTemplatesOpenBot
          : bayTemplatesStd;

    const bayGroup = new THREE.Group();
    bayGroup.position.set(0, y, z);
    bayGroup.rotation.x = -Math.atan(slope);

    const mAsph = new THREE.Mesh(tpl.asphaltGeo, mats.asphalt);
    mAsph.receiveShadow = true;
    bayGroup.add(mAsph);

    const mConc = new THREE.Mesh(tpl.concreteGeo, mats.concrete);
    mConc.castShadow = true;
    mConc.receiveShadow = true;
    bayGroup.add(mConc);

    const mSteel = new THREE.Mesh(tpl.steelGeo, mats.steel);
    mSteel.castShadow = true;
    mSteel.receiveShadow = true;
    bayGroup.add(mSteel);

    const mDark = new THREE.Mesh(tpl.darkGeo, mats.darkSteel);
    bayGroup.add(mDark);

    if (tpl.lowerLightGeo) {
      const mTunnel = new THREE.Mesh(tpl.lowerLightGeo, mats.tunnelLight);
      bayGroup.add(mTunnel);
    }

    deckGroup.add(bayGroup);
    deckBays.push({
      index: i,
      zone,
      portalType,
      z,
      baseY: y,
      basePitch: -Math.atan(slope),
      group: bayGroup,
    });
  }
  root.add(deckGroup);

  // ── 1B. Cantilevered Steel Inter-Deck Transfer Ramps (Physical Bottom ↔ Top Deck Driving!) ──
  const deckRamps = [];
  if (p.doubleDeck && rampSpecs.length) {
    const rampRoot = new THREE.Group();
    rampRoot.name = "InterDeckTransferRamps";
    const halfW = p.deckWidth / 2;
    const rampCenterX = halfW + 4.55;
    const rampWidth = 5.2;
    const rampHalfW = rampWidth / 2;

    for (const spec of rampSpecs) {
      const zEntryStart = bayZ(spec.entryBay) - p.bayLength / 2;
      const zSlopeStart = bayZ(spec.entryBay) + p.bayLength / 2;
      const zSlopeEnd = bayZ(spec.exitBay) - p.bayLength / 2;
      const zExitEnd = bayZ(spec.exitBay) + p.bayLength / 2;
      const slopeLen = zSlopeEnd - zSlopeStart;
      const isUp = spec.toDeck === "top";

      // Smooth cubic Hermite S-curve elevation along the transfer ramp
      const getRampY = (z) => {
        const t = Math.max(0, Math.min(1, (z - zSlopeStart) / slopeLen));
        const s = t * t * (3 - 2 * t);
        const yFrom = getDeckY(z, spec.fromDeck);
        const yTo = getDeckY(z, spec.toDeck);
        return yFrom * (1 - s) + yTo * s;
      };
      const getRampSlope = (z) => {
        const eps = 0.25;
        return (getRampY(z + eps) - getRampY(z - eps)) / (2 * eps);
      };

      const rampGroup = new THREE.Group();
      const steelParts = [];
      const concreteParts = [];
      const glowParts = [];

      // Build smooth segmented ramp roadway, box-girder underside, side crash barriers & cantilever support struts
      const segs = 22;
      const totalRampZ0 = zEntryStart;
      const totalRampZ1 = zExitEnd;
      const dz = (totalRampZ1 - totalRampZ0) / segs;

      for (let k = 0; k < segs; k++) {
        const z0 = totalRampZ0 + k * dz;
        const z1 = z0 + dz;
        const zm = (z0 + z1) * 0.5;
        const y0 = getRampY(z0);
        const y1 = getRampY(z1);
        const ym = (y0 + y1) * 0.5;
        const dy = y1 - y0;
        const segLen = Math.hypot(dz, dy) + 0.08;
        const pitch = -Math.atan2(dy, dz);

        // Asphalt surface segment
        const asphSeg = new THREE.Mesh(new THREE.BoxGeometry(rampWidth - 0.5, 0.55, segLen), mats.rampAsphalt);
        asphSeg.position.set(rampCenterX, ym - 0.28, zm);
        asphSeg.rotation.x = pitch;
        asphSeg.receiveShadow = true;
        rampGroup.add(asphSeg);

        // Structural steel box-girder spine directly underneath ramp slab
        steelParts.push(boxGeo(rampWidth + 0.35, 0.85, segLen, rampCenterX, ym - 0.92, zm, pitch, 0, 0));

        // Outer safety concrete crash barrier & steel guardrail (always present on far +X edge!)
        concreteParts.push(boxGeo(0.45, 1.05, segLen, rampCenterX + rampHalfW - 0.15, ym + 0.5, zm, pitch, 0, 0));
        steelParts.push(boxGeo(0.14, 0.14, segLen, rampCenterX + rampHalfW - 0.15, ym + 1.38, zm, pitch, 0, 0));

        // Inner concrete guardrail ONLY along the mid-ramp body (omitted at entry/exit portal throats so cars merge cleanly!)
        const inMouth = zm < zSlopeStart + 1.2 || zm > zSlopeEnd - 1.2;
        if (!inMouth) {
          concreteParts.push(boxGeo(0.42, 0.95, segLen, rampCenterX - rampHalfW + 0.15, ym + 0.45, zm, pitch, 0, 0));
        }

        // Glowing directional lane-guide chevron beacons along outer ramp wall
        if (k % 2 === 0) {
          glowParts.push(boxGeo(0.16, 0.26, 0.72, rampCenterX + rampHalfW - 0.42, ym + 0.88, zm, pitch, 0, 0));
        }

        // Cantilevered diagonal steel support brackets anchoring the ramp cleanly back into the bridge stiffening truss!
        if (k % 2 === 1) {
          const trussX = halfW + 0.45;
          const trussBotY = getDeckY(zm, "top") - effectiveTrussD;
          const trussTopY = getDeckY(zm, "top") - 0.65;
          // Horizontal cantilever arm under ramp
          steelParts.push(
            strutBetween(
              new THREE.Vector3(trussX, ym - 1.05, zm),
              new THREE.Vector3(rampCenterX + rampHalfW - 0.3, ym - 1.05, zm),
              0.46,
              0.52
            )
          );
          // Diagonal compression knee-brace down to lower truss chord (or tension hanger up to upper chord!)
          const anchorY = ym - 1.05 > trussBotY + 2.4 ? trussBotY + 0.2 : trussTopY - 0.2;
          steelParts.push(
            strutBetween(
              new THREE.Vector3(trussX, anchorY, zm),
              new THREE.Vector3(rampCenterX + rampHalfW * 0.55, ym - 1.15, zm),
              0.42,
              0.44
            )
          );
        }
      }

      // Overhead Steel Portal Archway & Illuminated Directional Signboard right at the Ramp Entry Throat!
      const signZ = zEntryStart + 3.0;
      const signY = getDeckY(signZ, spec.fromDeck);
      const signH = isUp ? 5.6 : 6.4;
      steelParts.push(boxGeo(0.4, signH, 0.4, halfW + 1.5, signY + signH / 2, signZ));
      steelParts.push(boxGeo(0.4, signH, 0.4, rampCenterX + rampHalfW, signY + signH / 2, signZ));
      steelParts.push(boxGeo(rampWidth + 1.8, 0.42, 0.42, rampCenterX - 0.2, signY + signH, signZ));

      const signMesh = new THREE.Mesh(
        new THREE.BoxGeometry(5.2, 1.55, 0.18),
        isUp ? mats.rampSignUp : mats.rampSignDown
      );
      signMesh.position.set(rampCenterX - 0.25, signY + signH - 0.65, signZ - 0.22);
      signMesh.rotation.y = Math.PI; // Faces approaching northbound (+Z) drivers!
      rampGroup.add(signMesh);

      // Glowing floor entry beacon markers guiding players into the open slip-lane mouth
      for (let gIdx = 0; gIdx < 4; gIdx++) {
        const gz = zEntryStart + 2 + gIdx * 3.5;
        const gy = getDeckY(gz, spec.fromDeck);
        glowParts.push(boxGeo(0.28, 0.12, 1.2, halfW + 1.25 + gIdx * 0.65, gy + 0.08, gz));
      }

      const steelMesh = new THREE.Mesh(safeMerge(steelParts), mats.steel);
      steelMesh.castShadow = true;
      steelMesh.receiveShadow = true;
      rampGroup.add(steelMesh);

      const concMesh = new THREE.Mesh(safeMerge(concreteParts), mats.concrete);
      concMesh.castShadow = true;
      concMesh.receiveShadow = true;
      rampGroup.add(concMesh);

      const glowMesh = new THREE.Mesh(safeMerge(glowParts), isUp ? mats.rampUpGlow : mats.rampDownGlow);
      rampGroup.add(glowMesh);

      rampRoot.add(rampGroup);
      deckRamps.push({
        id: spec.id,
        label: spec.label,
        fromDeck: spec.fromDeck,
        toDeck: spec.toDeck,
        sideSign: 1,
        entryBay: spec.entryBay,
        exitBay: spec.exitBay,
        zEntryStart,
        zSlopeStart,
        zSlopeEnd,
        zExitEnd,
        centerX: rampCenterX,
        width: rampWidth,
        innerX: rampCenterX - rampHalfW + 0.65,
        outerX: rampCenterX + rampHalfW - 0.85,
        getY: getRampY,
        getSlope: getRampSlope,
      });
    }
    root.add(rampRoot);
  }

  // ── 2. Two Monumental Art-Deco Towers ──
  const towers = [
    buildSuspensionTower(-halfMain, p, effectiveTrussD, mats),
    buildSuspensionTower(halfMain, p, effectiveTrussD, mats),
  ];
  towers.forEach((t) => root.add(t.group));

  // ── 3. Twin Braided Main Suspension Cables ──
  const mainCables = [];
  for (const s of [-1, 1]) {
    const pts = [];
    const samples = 140;
    for (let i = 0; i <= samples; i++) {
      const z = -suspHalfLen + (i / samples) * (suspHalfLen * 2);
      pts.push(new THREE.Vector3(s * cableX, getMainCableY(z), z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const cableGeo = new THREE.TubeGeometry(curve, 160, p.cableRadius, 14, false);
    const cableMesh = new THREE.Mesh(cableGeo, mats.cable);
    cableMesh.castShadow = true;
    root.add(cableMesh);
    mainCables.push({ side: s, curve, mesh: cableMesh });
  }

  // ── 4. Paired Vertical Suspender Ropes + Cast-Steel Cable Bands (Clear of Ramp Merge Portals!) ──
  const suspNodes = deckBays.filter((bay) => bay.zone !== "approach" && Math.abs(Math.abs(bay.z) - halfMain) >= 8);
  const ropeGeo = new THREE.CylinderGeometry(0.085, 0.085, 1, 8);
  const bandGeo = new THREE.CylinderGeometry(p.cableRadius + 0.16, p.cableRadius + 0.16, 1.05, 12);
  bandGeo.rotateX(Math.PI / 2);

  // Count active suspender positions (skip +X suspender right inside ramp merge portal bays so vehicles never clip a rope!)
  const activeSuspPairs = [];
  for (const bay of suspNodes) {
    for (const s of [-1, 1]) {
      if (s === 1 && bayPortalMap.has(bay.index)) continue;
      activeSuspPairs.push({ bay, s });
    }
  }

  const ropeInst = new THREE.InstancedMesh(ropeGeo, mats.suspenderSteel, activeSuspPairs.length * 2);
  const bandInst = new THREE.InstancedMesh(bandGeo, mats.darkSteel, activeSuspPairs.length);
  ropeInst.castShadow = true;

  const dummy = new THREE.Object3D();
  const suspenders = [];
  let ropeIdx = 0;
  let bandIdx = 0;

  for (const { bay, s } of activeSuspPairs) {
    const z = bay.z;
    const cy = getMainCableY(z);
    const dy = bay.baseY - 0.35;
    const len = Math.max(1.0, cy - dy);
    const slope = getMainCableY(z + 0.5) - getMainCableY(z - 0.5);
    const x = s * cableX;

    dummy.position.set(x, cy, z);
    dummy.rotation.set(-Math.atan(slope), 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    bandInst.setMatrixAt(bandIdx++, dummy.matrix);

    for (const dz of [-0.18, 0.18]) {
      dummy.position.set(x, dy + len / 2, z + dz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, len, 1);
      dummy.updateMatrix();
      ropeInst.setMatrixAt(ropeIdx, dummy.matrix);
      suspenders.push({ bayIndex: bay.index, instanceId: ropeIdx, side: s, x, z: z + dz, topY: cy, bottomY: dy });
      ropeIdx++;
    }
  }
  ropeInst.instanceMatrix.needsUpdate = true;
  bandInst.instanceMatrix.needsUpdate = true;
  root.add(ropeInst);
  root.add(bandInst);

  // ── 5. Shoreline Concrete Anchorages & Approach Viaduct Piers ──
  const anchorages = [
    buildAnchorage(-suspHalfLen, -1, getDeckY(-suspHalfLen), effectiveTrussD, p, mats),
    buildAnchorage(suspHalfLen, 1, getDeckY(suspHalfLen), effectiveTrussD, p, mats),
  ];
  anchorages.forEach((a) => root.add(a));

  const viaducts = [
    buildApproachPiers(-suspHalfLen, -totalHalfLen, getDeckY, effectiveTrussD, p, mats),
    buildApproachPiers(suspHalfLen, totalHalfLen, getDeckY, effectiveTrussD, p, mats),
  ];
  viaducts.forEach((v) => root.add(v));

  // ── 6. Median Twin-Arm Cobra-Head Streetlamps (Top Deck) ──
  const lampBays = deckBays.filter((_, i) => i % 2 === 0);
  const poleParts = [];
  poleParts.push(boxGeo(0.24, 9.5, 0.24, 0, 4.75, 0));
  for (const s of [-1, 1]) {
    poleParts.push(strutBetween(new THREE.Vector3(0, 8.6, 0), new THREE.Vector3(s * 2.8, 9.6, 0), 0.14, 0.14));
    poleParts.push(boxGeo(0.95, 0.22, 0.42, s * 3.1, 9.6, 0));
  }
  const poleInst = new THREE.InstancedMesh(safeMerge(poleParts), mats.galvanized, lampBays.length);
  const bulbInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.75, 0.14, 0.34), mats.lampGlow, lampBays.length * 2);

  let bIdx = 0;
  lampBays.forEach((bay, idx) => {
    dummy.position.set(0, bay.baseY + 1.0, bay.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    poleInst.setMatrixAt(idx, dummy.matrix);

    for (const s of [-1, 1]) {
      dummy.position.set(s * 3.1, bay.baseY + 10.46, bay.z);
      dummy.updateMatrix();
      bulbInst.setMatrixAt(bIdx++, dummy.matrix);
    }
  });
  poleInst.instanceMatrix.needsUpdate = true;
  bulbInst.instanceMatrix.needsUpdate = true;
  root.add(poleInst);
  root.add(bulbInst);

  // ── 7. Overhead Highway Gantry Sign Bridges ──
  const gantries = buildHighwayGantries(
    [-suspHalfLen - 32, -halfMain * 0.55, halfMain * 0.55, suspHalfLen + 32],
    getDeckY,
    p,
    mats
  );
  root.add(gantries);

  // ── 8. Maritime Channel Navigation Lights ──
  const navMidY = getDeckY(0) - effectiveTrussD - 1.0;
  for (const s of [-1, 1]) {
    const navLight = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), mats.navGreen);
    navLight.position.set(s * (p.deckWidth / 2 + 0.8), navMidY, 0);
    root.add(navLight);
  }

  let triangles = 0;
  root.traverse((obj) => {
    if (obj.isMesh && obj.geometry) {
      const geo = obj.geometry;
      const tri = geo.index ? geo.index.count / 3 : (geo.attributes.position?.count || 0) / 3;
      triangles += tri * (obj.isInstancedMesh ? obj.count : 1);
    }
  });

  function dispose() {
    root.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
    });
    Object.values(mats).forEach((m) => {
      if (m.map) m.map.dispose();
      if (m.roughnessMap) m.roughnessMap.dispose();
      if (m.bumpMap) m.bumpMap.dispose();
      m.dispose();
    });
  }

  return {
    root,
    params: p,
    effectiveTrussD,
    lowerDeckOffsetY,
    deckBays,
    deckRamps,
    towers,
    mainCables,
    suspenders,
    ropeInst,
    anchorages,
    viaducts,
    mats,
    getDeckY,
    getDeckSlope,
    getMainCableY,
    getLaneX: (sideSign, laneIdx) => getLaneCenterX(p.deckWidth, p.lanesPerDirection, sideSign, laneIdx),
    totalLength: totalHalfLen * 2,
    totalHalfLen,
    stats: {
      totalLengthMeters: Math.round(totalHalfLen * 2),
      mainSpanMeters: p.mainSpan,
      towerHeightMeters: p.towerHeight,
      bayCount: deckBays.length,
      rampCount: deckRamps.length,
      suspenderCount: suspenders.length,
      decks: p.doubleDeck ? 2 : 1,
      triangles: Math.round(triangles),
    },
    dispose,
  };
}
