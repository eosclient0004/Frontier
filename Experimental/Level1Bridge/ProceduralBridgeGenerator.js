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
  - Toggleable Single-Deck / Double-Deck Suspension Design
  - TRUE BOOLEAN TOP-DECK SPLIT-SECTION RAMP CUTOUTS IN THE MIDDLE OF THE ROAD:
      | normal road | underground ramp slot || split middle || underground ramp slot | normal road |
  - Open Median Crossover Sections allowing players to weave into the oncoming lanes
  - Outer Side Cantilevered Transfer Ramps on BOTH +X and -X bridge edges going UP & DOWN
  - Segmented modular 16m deck bays ready for seismic sway, torsional buckling, snapping & faults
==========================================================================================================================================*/

export const DEFAULT_BRIDGE_PARAMS = {
  mainSpan: 448,          // m between main towers (28 main bays)
  sideSpan: 176,          // m each side span (11 bays per side)
  approachLength: 144,    // m concrete viaduct approach on each shore (9 bays per shore)
  bayLength: 16,          // m structural module length
  deckWidth: 38,          // m wide 6-lane divided highway (accommodates center ramp slots + 2 outer lanes per side!)
  walkwayWidth: 2.5,      // m pedestrian walkway cantilevered on each side
  deckClearance: 52,      // m top-deck elevation above water at towers
  deckCamber: 6.5,        // m parabolic arch rise at midspan
  towerHeight: 174,       // m total tower saddle height above water
  trussDepth: 9.8,        // m stiffening truss depth (~7.3m clear headroom inside Bottom Deck)
  doubleDeck: true,       // Toggleable Top + Bottom Deck highway
  cableRadius: 0.56,      // m main suspension cable radius
  paintColor: "#b83c24",  // International Orange default
  weathering: 0.35,       // 0..1 rust/wear/tire tracks
  lanesPerDirection: 3,   // 6 lanes per deck (12 total when Double Deck is ON)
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

// Compute exact X center of every highway lane (lane 0 = inner ramp-aligned lane, lane 1 = middle, lane 2 = outer)
export function getLaneCenterX(deckWidth, lanesPerDirection, sideSign, laneIdx) {
  const margin = 0.075 * deckWidth;
  const medianHalf = 0.032 * deckWidth;
  const usable = deckWidth * 0.5 - margin - medianHalf;
  const laneW = usable / lanesPerDirection;
  const offsetFromCenter = medianHalf + (laneIdx + 0.5) * laneW;
  return sideSign * offsetFromCenter;
}

// Compute exact X bounds of the boolean inner ramp slot on each side of the median
function getCenterSlotBounds(deckWidth, lanesPerDirection) {
  const margin = 0.075 * deckWidth;
  const medianHalf = 0.032 * deckWidth;
  const usable = deckWidth * 0.5 - margin - medianHalf;
  const laneW = usable / lanesPerDirection;
  const innerEdge = Math.max(0.95, medianHalf + 0.12);
  const outerEdge = medianHalf + laneW + 0.35;
  return {
    innerEdge,
    outerEdge,
    width: outerEdge - innerEdge,
    center: (innerEdge + outerEdge) * 0.5,
  };
}

// ── Build Modular 16m Deck Bay Template with True Boolean Cutouts (Center Ramp Slots, Open Median Crossovers, Side Portals!) ──
function buildBayGeometryTemplates(p, effectiveTrussD, lowerDeckOffsetY, opts = {}) {
  const {
    openCenterSlots = false,     // Boolean cutout in Top Deck: | normal road | SLOT || middle || SLOT | normal road |
    openMedianTop = false,       // Open split median on Top Deck so players can cross into oncoming lanes!
    openMedianBottom = false,    // Open split median on Bottom Deck so players can cross into oncoming lanes!
    openTopPlusX = false,        // Side ramp merge portal on Top Deck (+X)
    openBottomPlusX = false,     // Vierendeel side truss portal on Bottom Deck (+X)
    openTopMinusX = false,       // Side ramp merge portal on Top Deck (-X)
    openBottomMinusX = false,    // Vierendeel side truss portal on Bottom Deck (-X)
  } = opts;

  const L = p.bayLength;
  const W = p.deckWidth;
  const halfW = W / 2;
  const walkW = p.walkwayWidth;
  const trussX = halfW + 0.42;
  const slabThick = 0.78;
  const slot = getCenterSlotBounds(W, p.lanesPerDirection);

  // 1. Asphalt Roadway Slabs (True Boolean Split when openCenterSlots = true!)
  const asphaltParts = [];
  if (openCenterSlots && p.doubleDeck) {
    // Boolean split Top Deck into: | outer left road | (OPEN SLOT) | center spine | (OPEN SLOT) | outer right road |
    const outerW = (halfW - 0.3) - slot.outerEdge;
    const outerCx = slot.outerEdge + outerW * 0.5;
    asphaltParts.push(boxGeo(outerW, slabThick, L, -outerCx, -slabThick / 2, 0));
    asphaltParts.push(boxGeo(outerW, slabThick, L, outerCx, -slabThick / 2, 0));
    // Center middle spine carrying the median divider & streetlamps
    asphaltParts.push(boxGeo(slot.innerEdge * 2, slabThick, L, 0, -slabThick / 2, 0));
  } else {
    const topSlab = new THREE.BoxGeometry(W - 0.6, slabThick, L);
    topSlab.translate(0, -slabThick / 2, 0);
    asphaltParts.push(topSlab);
  }
  if (openTopPlusX) asphaltParts.push(boxGeo(4.8, slabThick, L, halfW + 1.85, -slabThick / 2, 0));
  if (openTopMinusX) asphaltParts.push(boxGeo(4.8, slabThick, L, -(halfW + 1.85), -slabThick / 2, 0));

  if (p.doubleDeck) {
    // Bottom deck is always continuous full-width roadway underneath the boolean slots!
    const botSlab = new THREE.BoxGeometry(W - 0.6, slabThick, L);
    botSlab.translate(0, lowerDeckOffsetY - slabThick / 2, 0);
    asphaltParts.push(botSlab);
    if (openBottomPlusX) asphaltParts.push(boxGeo(4.8, slabThick, L, halfW + 1.85, lowerDeckOffsetY - slabThick / 2, 0));
    if (openBottomMinusX) asphaltParts.push(boxGeo(4.8, slabThick, L, -(halfW + 1.85), lowerDeckOffsetY - slabThick / 2, 0));
  }
  const asphaltGeo = safeMerge(asphaltParts);

  // 2. Concrete Elements (Jersey Median with Split Crossover Gaps, Outer Barriers, Sidewalks, Slot Retaining Curbs)
  const concreteParts = [];
  const njShape = createJerseyBarrierProfile(1.18, 0.78, 0.24);
  const outerBarrier = createJerseyBarrierProfile(1.05, 0.65, 0.26);

  // Top Deck center median (omitted on Split Crossover bays so players can cross into oncoming lanes!)
  if (!openMedianTop) {
    const njTop = new THREE.ExtrudeGeometry(njShape, { depth: L, bevelEnabled: false });
    njTop.translate(0, 0, -L / 2);
    concreteParts.push(njTop);
  }

  // Slot edge crash curbs framing the open center underground ramp wells on Top Deck
  if (openCenterSlots && p.doubleDeck) {
    for (const s of [-1, 1]) {
      concreteParts.push(boxGeo(0.42, 0.88, L, s * (slot.outerEdge + 0.21), 0.44, 0));
      concreteParts.push(boxGeo(0.32, 0.78, L, s * (slot.innerEdge - 0.16), 0.39, 0));
    }
  }

  for (const s of [-1, 1]) {
    const skipTopEdge = (s === 1 && openTopPlusX) || (s === -1 && openTopMinusX);
    if (!skipTopEdge) {
      const ob = new THREE.ExtrudeGeometry(outerBarrier, { depth: L, bevelEnabled: false });
      ob.translate(s * (halfW - 0.38), 0, -L / 2);
      concreteParts.push(ob);
      concreteParts.push(boxGeo(walkW, 0.34, L, s * (halfW + walkW / 2), 0.12, 0));
    }
  }

  if (p.doubleDeck) {
    if (!openMedianBottom) {
      const njBot = new THREE.ExtrudeGeometry(njShape, { depth: L, bevelEnabled: false });
      njBot.translate(0, lowerDeckOffsetY, -L / 2);
      concreteParts.push(njBot);
    }
    for (const s of [-1, 1]) {
      const skipBotEdge = (s === 1 && openBottomPlusX) || (s === -1 && openBottomMinusX);
      if (!skipBotEdge) {
        const obBot = new THREE.ExtrudeGeometry(outerBarrier, { depth: L, bevelEnabled: false });
        obBot.translate(s * (halfW - 0.38), lowerDeckOffsetY, -L / 2);
        concreteParts.push(obBot);
        concreteParts.push(boxGeo(0.7, 0.28, L, s * (halfW + 0.05), lowerDeckOffsetY + 0.14, 0));
      }
    }
  }
  const concreteGeo = safeMerge(concreteParts);

  // 3. Painted Structural Steel (Warren Stiffening Truss, Boolean-Split Floor I-Beams, Slot Box Headers, Guardrails)
  const steelParts = [];
  const topY = -0.62;
  const botY = -effectiveTrussD;

  for (const s of [-1, 1]) {
    const x = s * trussX;
    const isPortalOpen = (s === 1 && openBottomPlusX) || (s === -1 && openBottomMinusX);
    const skipTopRail = (s === 1 && openTopPlusX) || (s === -1 && openTopMinusX);

    steelParts.push(boxGeo(0.98, 0.88, L, x, topY, 0));
    steelParts.push(boxGeo(0.98, 0.88, L, x, botY, 0));

    const postZList = isPortalOpen ? [-L / 2 + 0.38, L / 2 - 0.38] : [-L / 2 + 0.28, 0, L / 2 - 0.28];
    for (const zp of postZList) {
      const pw = isPortalOpen ? 0.96 : 0.7;
      steelParts.push(boxGeo(pw, effectiveTrussD - 0.6, 0.82, x, (topY + botY) / 2, zp));
      steelParts.push(boxGeo(1.18, 1.45, 1.6, x, topY - 0.35, zp));
      steelParts.push(boxGeo(1.18, 1.45, 1.6, x, botY + 0.35, zp));
    }

    if (isPortalOpen) {
      steelParts.push(boxGeo(1.12, 1.35, L, x, topY - 0.6, 0));
      for (const ez of [-1, 1]) {
        const h1 = new THREE.Vector3(x, topY - 2.6, ez * (L / 2 - 0.5));
        const h2 = new THREE.Vector3(x, topY - 0.9, ez * (L / 2 - 2.6));
        steelParts.push(strutBetween(h1, h2, 0.85, 0.72));
      }
    } else {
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

    for (const zb of [-6, -2, 2, 6]) {
      const b1 = new THREE.Vector3(x, topY - 1.5, zb);
      const b2 = new THREE.Vector3(s * (halfW + walkW - 0.15), -0.05, zb);
      steelParts.push(strutBetween(b1, b2, 0.26, 0.28));
    }

    if (!skipTopRail) {
      const railX = s * (halfW + walkW - 0.14);
      steelParts.push(boxGeo(0.16, 0.12, L, railX, 1.42, 0));
      steelParts.push(boxGeo(0.12, 0.1, L, railX, 0.42, 0));
      for (let zr = -L / 2 + 0.8; zr <= L / 2 - 0.4; zr += 1.6) {
        const isMain = Math.abs(zr % 4) < 0.9;
        steelParts.push(boxGeo(isMain ? 0.18 : 0.08, 1.25, isMain ? 0.18 : 0.08, railX, 0.84, zr));
      }
    }

    if (p.doubleDeck && !isPortalOpen) {
      steelParts.push(boxGeo(0.14, 0.26, L, s * (halfW + 0.16), lowerDeckOffsetY + 1.1, 0));
      steelParts.push(boxGeo(0.14, 0.14, L, s * (halfW + 0.16), lowerDeckOffsetY + 1.85, 0));
    }
  }

  // Transverse Floor I-Beams under Top Deck (BOOLEAN-TRIMMED around the Center Ramp Slots so ZERO beams block cars!)
  if (openCenterSlots && p.doubleDeck) {
    const outerBeamW = trussX - slot.outerEdge;
    const outerBeamCx = slot.outerEdge + outerBeamW * 0.5;
    for (const zf of [-6, -2, 2, 6]) {
      steelParts.push(boxGeo(outerBeamW, 0.95, 0.44, -outerBeamCx, topY - 0.5, zf));
      steelParts.push(boxGeo(outerBeamW, 0.95, 0.44, outerBeamCx, topY - 0.5, zf));
    }
    // Longitudinal Box Header Girders & Guardrails cleanly framing both sides of the open Center Ramp Wells!
    for (const s of [-1, 1]) {
      steelParts.push(boxGeo(0.55, 1.05, L, s * (slot.outerEdge + 0.24), topY - 0.48, 0));
      steelParts.push(boxGeo(0.45, 1.05, L, s * (slot.innerEdge - 0.18), topY - 0.48, 0));
      steelParts.push(boxGeo(0.14, 0.14, L, s * (slot.outerEdge + 0.22), 1.18, 0));
    }
    // Center spine structural girder supporting middle median between the two ramp wells
    steelParts.push(boxGeo(slot.innerEdge * 1.9, 1.05, L, 0, topY - 0.5, 0));
  } else {
    for (const zf of [-6, -2, 2, 6]) {
      steelParts.push(boxGeo(trussX * 2, 0.95, 0.44, 0, topY - 0.5, zf));
    }
  }

  // Bottom Floor Beams supporting Lower Deck (continuous full-width)
  const botBeamY = p.doubleDeck ? lowerDeckOffsetY - slabThick - 0.35 : botY;
  for (const zb of (p.doubleDeck ? [-6, -2, 2, 6] : [-L / 2 + 0.3, 0, L / 2 - 0.3])) {
    steelParts.push(boxGeo(trussX * 2, 0.72, 0.52, 0, botBeamY, zb));
  }

  // Horizontal Wind X-Bracing safely underneath the bottom-most floor beams
  const windY = p.doubleDeck ? botBeamY - 0.35 : botY;
  steelParts.push(strutBetween(new THREE.Vector3(-trussX, windY, -L / 2 + 0.4), new THREE.Vector3(trussX, windY, L / 2 - 0.4), 0.38, 0.32));
  steelParts.push(strutBetween(new THREE.Vector3(trussX, windY, -L / 2 + 0.4), new THREE.Vector3(-trussX, windY, L / 2 - 0.4), 0.38, 0.32));

  // Longitudinal Stringers underneath roadways (respecting boolean cutout!)
  for (const xs of [-halfW * 0.72, -halfW * 0.42, 0, halfW * 0.42, halfW * 0.72]) {
    const insideSlot = openCenterSlots && p.doubleDeck && Math.abs(xs) > slot.innerEdge && Math.abs(xs) < slot.outerEdge;
    if (!insideSlot) {
      steelParts.push(boxGeo(0.32, 0.68, L, xs, topY - 0.42, 0));
    }
    if (p.doubleDeck) {
      steelParts.push(boxGeo(0.32, 0.62, L, xs, botBeamY, 0));
    }
  }

  const steelGeo = safeMerge(steelParts);

  // 4. Dark Hardware (Expansion Joint Plates, Suspender Clevis Anchors, Catwalk)
  const darkParts = [];
  if (!openCenterSlots) {
    darkParts.push(boxGeo(W - 0.5, 0.06, 0.42, 0, 0.02, L / 2 - 0.21));
  }
  if (p.doubleDeck) {
    darkParts.push(boxGeo(W - 0.5, 0.06, 0.42, 0, lowerDeckOffsetY + 0.02, L / 2 - 0.21));
    for (const xc of [-halfW * 0.78, halfW * 0.78]) {
      darkParts.push(boxGeo(0.55, 0.32, L, xc, topY - 1.12, 0));
    }
  } else {
    darkParts.push(boxGeo(2.1, 0.14, L, 0, botY + 0.38, 0));
  }
  for (const s of [-1, 1]) {
    darkParts.push(boxGeo(0.75, 0.75, 1.1, s * (halfW + 1.05), topY + 0.35, 0));
  }
  const darkGeo = safeMerge(darkParts);

  // 5. Lower-Deck Overhead Tunnel LED Light Bars (shifted cleanly to outer lanes in Center Slot bays!)
  let lowerLightGeo = null;
  if (p.doubleDeck) {
    const lightParts = [];
    const lxPos = openCenterSlots ? halfW * 0.68 : halfW * 0.52;
    for (const xl of [-lxPos, lxPos]) {
      for (const zl of [-4, 4]) {
        lightParts.push(boxGeo(2.4, 0.18, 0.42, xl, topY - 1.06, zl));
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

function buildAnchorage(zPos, dirSign, deckY, effectiveTrussD, p, mats) {
  const group = new THREE.Group();
  group.position.set(0, 0, zPos);

  const legX = p.deckWidth / 2 + 1.15;
  const parts = [];
  const totalH = deckY + 14;
  const underDeckY = deckY - effectiveTrussD - 1.6;

  parts.push(boxGeo(p.deckWidth + 16, underDeckY + 14, 34, 0, (underDeckY - 14) / 2, dirSign * 14));
  for (const s of [-1, 1]) {
    parts.push(boxGeo(9.5, totalH + 14, 32, s * (legX + 3.4), (totalH - 14) / 2, dirSign * 14));
    parts.push(boxGeo(11.2, totalH * 0.72, 18, s * (legX + 3.6), (totalH * 0.72 - 14) / 2, dirSign * 18));
  }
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

function buildHighwayGantries(zList, getDeckY, p, mats) {
  const group = new THREE.Group();
  const halfW = p.deckWidth / 2;
  const signTexA = createHighwaySignTexture({
    route: "101",
    title: p.doubleDeck ? "SPLIT DECK" : "BAY CROSSING",
    subtitle: p.doubleDeck ? "CENTER & SIDE RAMPS  ·  CROSSOVER AHEAD" : "MAIN SPAN  ·  6 EXPRESS LANES",
  });
  const signTexB = createHighwaySignTexture({
    route: "01",
    title: "BAY CROSSING",
    subtitle: "CENTER TUNNEL RAMPS  ·  WATCH ONCOMING",
  });
  const signMatA = new THREE.MeshStandardMaterial({ map: signTexA, roughness: 0.42, metalness: 0.12 });
  const signMatB = new THREE.MeshStandardMaterial({ map: signTexB, roughness: 0.42, metalness: 0.12 });

  zList.forEach((z, idx) => {
    const g = new THREE.Group();
    const y = getDeckY(z);
    g.position.set(0, y, z);

    const frameParts = [];
    const h = 9.4;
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
      const sign = new THREE.Mesh(new THREE.BoxGeometry(11.8, 4.1, 0.2), idx % 2 === 0 ? signMatA : signMatB);
      sign.position.set(s * (halfW * 0.54), h - 1.1, 0.65);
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

  const effectiveTrussD = p.doubleDeck ? Math.max(p.trussDepth, 9.8) : p.trussDepth;
  const lowerDeckOffsetY = -(effectiveTrussD - 0.88); // ~ -8.92m below top deck

  const halfMain = p.mainSpan / 2;
  const suspHalfLen = halfMain + p.sideSpan;
  const totalHalfLen = suspHalfLen + p.approachLength;
  const cableX = p.deckWidth / 2 + 1.15;
  const slot = getCenterSlotBounds(p.deckWidth, p.lanesPerDirection);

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
    suspenderSteel: new THREE.MeshStandardMaterial({ color: "#b7bec7", roughness: 0.34, metalness: 0.82 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: "#2b2f36", roughness: 0.52, metalness: 0.72 }),
    galvanized: new THREE.MeshStandardMaterial({ color: "#8e969e", roughness: 0.45, metalness: 0.7 }),
    fenderDark: new THREE.MeshStandardMaterial({ color: "#1e2022", roughness: 0.88, metalness: 0.08 }),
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
      emissiveIntensity: 3.6,
      roughness: 0.2,
    }),
    rampDownGlow: new THREE.MeshStandardMaterial({
      color: "#7dd3fc",
      emissive: new THREE.Color("#0ea5e9"),
      emissiveIntensity: 3.6,
      roughness: 0.2,
    }),
    crossoverGlow: new THREE.MeshStandardMaterial({
      color: "#fde68a",
      emissive: new THREE.Color("#f59e0b"),
      emissiveIntensity: 3.2,
      roughness: 0.2,
    }),
    rampSignUp: new THREE.MeshStandardMaterial({
      map: createRampSignTexture({ direction: "up", title: "UPPER DECK", subtitle: "CLIMB RAMP  ▲" }),
      roughness: 0.4,
      metalness: 0.1,
    }),
    rampSignDown: new THREE.MeshStandardMaterial({
      map: createRampSignTexture({ direction: "down", title: "LOWER DECK", subtitle: "UNDERGROUND RAMP  ▼" }),
      roughness: 0.4,
      metalness: 0.1,
    }),
  };

  const root = new THREE.Group();
  root.name = "Level1_ProceduralSuspensionBridge";

  const totalBays = evenMainBays + sideBays * 2 + appBays * 2;
  const startZ = -totalHalfLen + p.bayLength / 2;
  const bayZ = (idx) => startZ + idx * p.bayLength;

  // ── 0. Plan Boolean Bay Features: Center Split-Road Underground Ramp Slots + Open Median Crossovers + Both-Sides Cantilever Ramps ──
  const bayFlags = Array.from({ length: totalBays }, () => ({
    openCenterSlots: false,
    openMedianTop: false,
    openMedianBottom: false,
    openTopPlusX: false,
    openBottomPlusX: false,
    openTopMinusX: false,
    openBottomMinusX: false,
  }));

  const centerStationSpecs = [];
  const sideRampSpecs = [];
  const medianOpenZones = [];

  if (p.doubleDeck) {
    const southSideStart = appBays + 1;
    const mainStart = appBays + sideBays + 2;
    const mainMid = appBays + sideBays + Math.floor(evenMainBays / 2);
    const northSideStart = appBays + sideBays + evenMainBays + 1;

    // A) TWO CENTER SPLIT-SECTION UNDERGROUND RAMP STATIONS ON THE MAIN SPAN:
    //    | normal road | underground ramp slot || middle || underground ramp slot | normal road |
    //    Each station has 5 open boolean cutout bays (80m long) + 2 open median crossover bays right before & after!
    const st1Start = mainStart + 1;
    const st1End = st1Start + 4; // 5 bays inclusive
    const st2Start = Math.max(st1End + 5, mainMid + 2);
    const st2End = Math.min(appBays + sideBays + evenMainBays - 3, st2Start + 4);

    if (st1End < st2Start - 2) {
      // Station 1: +X slot dives TOP->BOTTOM, -X slot climbs BOTTOM->TOP
      centerStationSpecs.push({
        id: "center-st1",
        startBay: st1Start,
        endBay: st1End,
        plusX: { fromDeck: "top", toDeck: "bottom", label: "Center Underground Ramp ▼" },
        minusX: { fromDeck: "bottom", toDeck: "top", label: "Oncoming Climb Ramp ▲" },
      });
    }
    if (st2End - st2Start >= 4) {
      // Station 2: +X slot climbs BOTTOM->TOP, -X slot dives TOP->BOTTOM
      centerStationSpecs.push({
        id: "center-st2",
        startBay: st2Start,
        endBay: st2End,
        plusX: { fromDeck: "bottom", toDeck: "top", label: "Center Climb Ramp ▲" },
        minusX: { fromDeck: "top", toDeck: "bottom", label: "Oncoming Underground Ramp ▼" },
      });
    }

    for (const st of centerStationSpecs) {
      for (let b = st.startBay; b <= st.endBay; b++) {
        bayFlags[b].openCenterSlots = true;
      }
      // Open Split Median Crossover Gaps right BEFORE and right AFTER each Center Ramp Station so players can cross into oncoming lanes!
      const preBays = [st.startBay - 2, st.startBay - 1];
      const postBays = [st.endBay + 1, st.endBay + 2];
      for (const group of [preBays, postBays]) {
        const valid = group.filter((b) => b >= 2 && b < totalBays - 2 && !bayFlags[b].openCenterSlots);
        if (valid.length) {
          for (const b of valid) {
            bayFlags[b].openMedianTop = true;
            bayFlags[b].openMedianBottom = true;
          }
          medianOpenZones.push({
            zStart: bayZ(valid[0]) - p.bayLength / 2,
            zEnd: bayZ(valid[valid.length - 1]) + p.bayLength / 2,
          });
        }
      }
    }

    // Also add one open Split Median Crossover right at Midspan center so racers can switch sides mid-bridge!
    if (mainMid - 1 >= 0 && !bayFlags[mainMid].openCenterSlots && !bayFlags[mainMid - 1].openCenterSlots) {
      bayFlags[mainMid - 1].openMedianTop = true;
      bayFlags[mainMid - 1].openMedianBottom = true;
      bayFlags[mainMid].openMedianTop = true;
      bayFlags[mainMid].openMedianBottom = true;
      medianOpenZones.push({
        zStart: bayZ(mainMid - 1) - p.bayLength / 2,
        zEnd: bayZ(mainMid) + p.bayLength / 2,
      });
    }

    // B) OUTER SIDE CANTILEVERED TRANSFER RAMPS ON BOTH SIDES (+X AND -X) IN SIDE SPANS!
    const sideSpanBays = 4;
    const rawSides = [
      // South Side Span: +X goes TOP->BOTTOM, -X goes BOTTOM->TOP
      { id: "side-south-r", sideSign: 1, entryBay: southSideStart, exitBay: southSideStart + sideSpanBays + 1, fromDeck: "top", toDeck: "bottom", label: "South Outer Lower Ramp ▼" },
      { id: "side-south-l", sideSign: -1, entryBay: southSideStart, exitBay: southSideStart + sideSpanBays + 1, fromDeck: "bottom", toDeck: "top", label: "South Oncoming Upper Ramp ▲" },
      // North Side Span: +X goes BOTTOM->TOP, -X goes TOP->BOTTOM
      { id: "side-north-r", sideSign: 1, entryBay: northSideStart, exitBay: northSideStart + sideSpanBays + 1, fromDeck: "bottom", toDeck: "top", label: "North Outer Upper Ramp ▲" },
      { id: "side-north-l", sideSign: -1, entryBay: northSideStart, exitBay: northSideStart + sideSpanBays + 1, fromDeck: "top", toDeck: "bottom", label: "North Oncoming Lower Ramp ▼" },
    ];

    for (const sr of rawSides) {
      if (sr.entryBay >= 1 && sr.exitBay < totalBays - 1) {
        const zA = bayZ(sr.entryBay);
        const zB = bayZ(sr.exitBay);
        const crossesTower = (zA < -halfMain && zB > -halfMain) || (zA < halfMain && zB > halfMain);
        if (!crossesTower) {
          sideRampSpecs.push(sr);
          if (sr.sideSign === 1) {
            bayFlags[sr.entryBay][sr.fromDeck === "top" ? "openTopPlusX" : "openBottomPlusX"] = true;
            bayFlags[sr.exitBay][sr.toDeck === "top" ? "openTopPlusX" : "openBottomPlusX"] = true;
          } else {
            bayFlags[sr.entryBay][sr.fromDeck === "top" ? "openTopMinusX" : "openBottomMinusX"] = true;
            bayFlags[sr.exitBay][sr.toDeck === "top" ? "openTopMinusX" : "openBottomMinusX"] = true;
          }
        }
      }
    }
  }

  // ── 1. Modular Articulated Deck Bays (Memoized Template Cache per Boolean Flag Combination!) ──
  const templateCache = new Map();
  function getTemplateForFlags(f) {
    const key = [
      f.openCenterSlots ? 1 : 0,
      f.openMedianTop ? 1 : 0,
      f.openMedianBottom ? 1 : 0,
      f.openTopPlusX ? 1 : 0,
      f.openBottomPlusX ? 1 : 0,
      f.openTopMinusX ? 1 : 0,
      f.openBottomMinusX ? 1 : 0,
    ].join("");
    if (!templateCache.has(key)) {
      templateCache.set(key, buildBayGeometryTemplates(p, effectiveTrussD, lowerDeckOffsetY, f));
    }
    return templateCache.get(key);
  }

  const deckGroup = new THREE.Group();
  deckGroup.name = "ModularDeckBays";
  const deckBays = [];

  for (let i = 0; i < totalBays; i++) {
    const z = bayZ(i);
    const y = getDeckY(z);
    const slope = getDeckSlope(z);
    const zone = Math.abs(z) <= halfMain ? "main" : Math.abs(z) <= suspHalfLen ? "side" : "approach";
    const flags = bayFlags[i];
    const tpl = getTemplateForFlags(flags);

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

    // Glowing amber floor crossover markers along Split Median Crossover gaps!
    if (flags.openMedianTop) {
      for (const mz of [-5.5, 0, 5.5]) {
        const dotTop = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 1.8), mats.crossoverGlow);
        dotTop.position.set(0, 0.04, mz);
        bayGroup.add(dotTop);
        if (p.doubleDeck && flags.openMedianBottom) {
          const dotBot = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 1.8), mats.crossoverGlow);
          dotBot.position.set(0, lowerDeckOffsetY + 0.04, mz);
          bayGroup.add(dotBot);
        }
      }
    }

    deckGroup.add(bayGroup);
    deckBays.push({
      index: i,
      zone,
      flags,
      z,
      baseY: y,
      basePitch: -Math.atan(slope),
      group: bayGroup,
    });
  }
  root.add(deckGroup);

  // ── 1B. BUILD CENTER SPLIT-ROAD UNDERGROUND RAMPS + OUTER SIDE CANTILEVERED RAMPS ──
  const deckRamps = [];
  let rampRoot = null;
  if (p.doubleDeck) {
    rampRoot = new THREE.Group();
    rampRoot.name = "AllInterDeckTransferRamps";
    const halfW = p.deckWidth / 2;

    // PART A: CENTER SPLIT-ROAD BOOLEAN UNDERGROUND RAMP SLOTS (Right in the middle of the highway!)
    for (const st of centerStationSpecs) {
      const zSlotStart = bayZ(st.startBay) - p.bayLength / 2;
      const zSlotEnd = bayZ(st.endBay) + p.bayLength / 2;
      // Leave 8m flat portal headroom inside the slot before/after the sloped ramp deck
      const zSlopeStart = zSlotStart + 6;
      const zSlopeEnd = zSlotEnd - 6;
      const slopeLen = zSlopeEnd - zSlopeStart;

      for (const sideSign of [1, -1]) {
        const cfg = sideSign === 1 ? st.plusX : st.minusX;
        const isUp = cfg.toDeck === "top";
        const cx = sideSign * slot.center;
        const rw = slot.width - 0.36;

        const getRampY = (z) => {
          const t = Math.max(0, Math.min(1, (z - zSlopeStart) / slopeLen));
          const s = t * t * (3 - 2 * t);
          return getDeckY(z, cfg.fromDeck) * (1 - s) + getDeckY(z, cfg.toDeck) * s;
        };
        const getRampSlope = (z) => {
          const eps = 0.25;
          return (getRampY(z + eps) - getRampY(z - eps)) / (2 * eps);
        };

        const rGroup = new THREE.Group();
        const steelParts = [];
        const glowParts = [];
        const segs = 18;
        const dz = (zSlotEnd - zSlotStart) / segs;

        for (let k = 0; k < segs; k++) {
          const z0 = zSlotStart + k * dz;
          const z1 = z0 + dz;
          const zm = (z0 + z1) * 0.5;
          const y0 = getRampY(z0);
          const y1 = getRampY(z1);
          const ym = (y0 + y1) * 0.5;
          const dy = y1 - y0;
          const segLen = Math.hypot(dz, dy) + 0.08;
          const pitch = -Math.atan2(dy, dz);

          // Sloped ramp asphalt deck plunging smoothly from Top Deck down into Bottom Deck!
          const asph = new THREE.Mesh(new THREE.BoxGeometry(rw, 0.52, segLen), mats.rampAsphalt);
          asph.position.set(cx, ym - 0.26, zm);
          asph.rotation.x = pitch;
          asph.receiveShadow = true;
          rGroup.add(asph);

          // Structural steel underside spine & side retaining skirts enclosing the ramp cleanly
          steelParts.push(boxGeo(rw + 0.25, 0.72, segLen, cx, ym - 0.85, zm, pitch, 0, 0));

          // Vertical steel side-wall ribs tying the sloped ramp cleanly down to the Bottom Deck!
          if (k % 3 === 1) {
            const botY = getDeckY(zm, "bottom");
            const hCol = Math.max(0.4, ym - 0.85 - botY);
            if (hCol > 0.5) {
              steelParts.push(boxGeo(0.28, hCol, 0.45, cx - rw * 0.46, botY + hCol / 2, zm));
              steelParts.push(boxGeo(0.28, hCol, 0.45, cx + rw * 0.46, botY + hCol / 2, zm));
            }
          }

          // Glowing LED guide strips lining both sides of the underground ramp slot!
          if (k % 2 === 0) {
            glowParts.push(boxGeo(0.14, 0.14, 1.2, cx - rw * 0.45, ym + 0.16, zm, pitch, 0, 0));
            glowParts.push(boxGeo(0.14, 0.14, 1.2, cx + rw * 0.45, ym + 0.16, zm, pitch, 0, 0));
          }
        }

        // Illuminated Overhead Sign Frame spanning directly over the Center Ramp Slot Entrance!
        const signZ = zSlotStart - 2.0;
        const signBaseY = getDeckY(signZ, cfg.fromDeck);
        const signH = cfg.fromDeck === "top" ? 6.2 : 5.5;
        steelParts.push(boxGeo(0.32, signH, 0.32, cx - rw * 0.48, signBaseY + signH / 2, signZ));
        steelParts.push(boxGeo(0.32, signH, 0.32, cx + rw * 0.48, signBaseY + signH / 2, signZ));
        steelParts.push(boxGeo(rw + 0.4, 0.34, 0.34, cx, signBaseY + signH, signZ));

        const signMesh = new THREE.Mesh(
          new THREE.BoxGeometry(rw * 0.92, 1.45, 0.18),
          isUp ? mats.rampSignUp : mats.rampSignDown
        );
        signMesh.position.set(cx, signBaseY + signH - 0.65, signZ - 0.18);
        signMesh.rotation.y = Math.PI; // readable by northbound (+Z) drivers!
        rGroup.add(signMesh);

        const sMesh = new THREE.Mesh(safeMerge(steelParts), mats.steel);
        sMesh.castShadow = true;
        sMesh.receiveShadow = true;
        rGroup.add(sMesh);
        rGroup.add(new THREE.Mesh(safeMerge(glowParts), isUp ? mats.rampUpGlow : mats.rampDownGlow));

        rampRoot.add(rGroup);
        deckRamps.push({
          id: `${st.id}-${sideSign > 0 ? "r" : "l"}`,
          kind: "center",
          label: cfg.label,
          fromDeck: cfg.fromDeck,
          toDeck: cfg.toDeck,
          sideSign,
          zEntryStart: zSlotStart - 6,
          zSlopeStart,
          zSlopeEnd,
          zExitEnd: zSlotEnd + 6,
          centerX: cx,
          width: rw,
          minX: Math.min(sideSign * slot.innerEdge, sideSign * slot.outerEdge) + 0.35,
          maxX: Math.max(sideSign * slot.innerEdge, sideSign * slot.outerEdge) - 0.35,
          getY: getRampY,
          getSlope: getRampSlope,
        });
      }
    }

    // PART B: OUTER SIDE CANTILEVERED TRANSFER RAMPS (On BOTH +X and -X outer sides of the bridge!)
    const rampWidth = 5.2;
    const rampHalfW = rampWidth / 2;

    for (const spec of sideRampSpecs) {
      const s = spec.sideSign; // +1 or -1
      const rampCenterX = s * (halfW + 4.55);
      const zEntryStart = bayZ(spec.entryBay) - p.bayLength / 2;
      const zSlopeStart = bayZ(spec.entryBay) + p.bayLength / 2;
      const zSlopeEnd = bayZ(spec.exitBay) - p.bayLength / 2;
      const zExitEnd = bayZ(spec.exitBay) + p.bayLength / 2;
      const slopeLen = zSlopeEnd - zSlopeStart;
      const isUp = spec.toDeck === "top";

      const getRampY = (z) => {
        const t = Math.max(0, Math.min(1, (z - zSlopeStart) / slopeLen));
        const sm = t * t * (3 - 2 * t);
        return getDeckY(z, spec.fromDeck) * (1 - sm) + getDeckY(z, spec.toDeck) * sm;
      };
      const getRampSlope = (z) => {
        const eps = 0.25;
        return (getRampY(z + eps) - getRampY(z - eps)) / (2 * eps);
      };

      const rampGroup = new THREE.Group();
      const steelParts = [];
      const concreteParts = [];
      const glowParts = [];

      const segs = 22;
      const dz = (zExitEnd - zEntryStart) / segs;

      for (let k = 0; k < segs; k++) {
        const z0 = zEntryStart + k * dz;
        const z1 = z0 + dz;
        const zm = (z0 + z1) * 0.5;
        const y0 = getRampY(z0);
        const y1 = getRampY(z1);
        const ym = (y0 + y1) * 0.5;
        const dy = y1 - y0;
        const segLen = Math.hypot(dz, dy) + 0.08;
        const pitch = -Math.atan2(dy, dz);

        const asphSeg = new THREE.Mesh(new THREE.BoxGeometry(rampWidth - 0.5, 0.55, segLen), mats.rampAsphalt);
        asphSeg.position.set(rampCenterX, ym - 0.28, zm);
        asphSeg.rotation.x = pitch;
        asphSeg.receiveShadow = true;
        rampGroup.add(asphSeg);

        steelParts.push(boxGeo(rampWidth + 0.35, 0.85, segLen, rampCenterX, ym - 0.92, zm, pitch, 0, 0));

        // Outer edge crash barrier & guardrail
        const outerWallX = rampCenterX + s * (rampHalfW - 0.15);
        const innerWallX = rampCenterX - s * (rampHalfW - 0.15);
        concreteParts.push(boxGeo(0.45, 1.05, segLen, outerWallX, ym + 0.5, zm, pitch, 0, 0));
        steelParts.push(boxGeo(0.14, 0.14, segLen, outerWallX, ym + 1.38, zm, pitch, 0, 0));

        const inMouth = zm < zSlopeStart + 1.2 || zm > zSlopeEnd - 1.2;
        if (!inMouth) {
          concreteParts.push(boxGeo(0.42, 0.95, segLen, innerWallX, ym + 0.45, zm, pitch, 0, 0));
        }

        if (k % 2 === 0) {
          glowParts.push(boxGeo(0.16, 0.26, 0.72, outerWallX - s * 0.28, ym + 0.88, zm, pitch, 0, 0));
        }

        // Cantilevered diagonal steel brackets anchoring ramp back to main bridge truss
        if (k % 2 === 1) {
          const trussX = s * (halfW + 0.45);
          const trussBotY = getDeckY(zm, "top") - effectiveTrussD;
          const trussTopY = getDeckY(zm, "top") - 0.65;
          steelParts.push(
            strutBetween(
              new THREE.Vector3(trussX, ym - 1.05, zm),
              new THREE.Vector3(outerWallX - s * 0.15, ym - 1.05, zm),
              0.46,
              0.52
            )
          );
          const anchorY = ym - 1.05 > trussBotY + 2.4 ? trussBotY + 0.2 : trussTopY - 0.2;
          steelParts.push(
            strutBetween(
              new THREE.Vector3(trussX, anchorY, zm),
              new THREE.Vector3(rampCenterX + s * (rampHalfW * 0.55), ym - 1.15, zm),
              0.42,
              0.44
            )
          );
        }
      }

      // Overhead Entry Portal Sign
      const signZ = zEntryStart + 3.0;
      const signY = getDeckY(signZ, spec.fromDeck);
      const signH = isUp ? 5.6 : 6.4;
      steelParts.push(boxGeo(0.4, signH, 0.4, s * (halfW + 1.5), signY + signH / 2, signZ));
      steelParts.push(boxGeo(0.4, signH, 0.4, rampCenterX + s * rampHalfW, signY + signH / 2, signZ));
      steelParts.push(boxGeo(rampWidth + 1.8, 0.42, 0.42, rampCenterX - s * 0.2, signY + signH, signZ));

      const signMesh = new THREE.Mesh(
        new THREE.BoxGeometry(5.2, 1.55, 0.18),
        isUp ? mats.rampSignUp : mats.rampSignDown
      );
      signMesh.position.set(rampCenterX - s * 0.25, signY + signH - 0.65, signZ - 0.22);
      signMesh.rotation.y = Math.PI;
      rampGroup.add(signMesh);

      for (let gIdx = 0; gIdx < 4; gIdx++) {
        const gz = zEntryStart + 2 + gIdx * 3.5;
        const gy = getDeckY(gz, spec.fromDeck);
        glowParts.push(boxGeo(0.28, 0.12, 1.2, s * (halfW + 1.25 + gIdx * 0.65), gy + 0.08, gz));
      }

      const steelMesh = new THREE.Mesh(safeMerge(steelParts), mats.steel);
      steelMesh.castShadow = true;
      steelMesh.receiveShadow = true;
      rampGroup.add(steelMesh);

      const concMesh = new THREE.Mesh(safeMerge(concreteParts), mats.concrete);
      concMesh.castShadow = true;
      concMesh.receiveShadow = true;
      rampGroup.add(concMesh);

      rampGroup.add(new THREE.Mesh(safeMerge(glowParts), isUp ? mats.rampUpGlow : mats.rampDownGlow));
      rampRoot.add(rampGroup);

      const xA = rampCenterX - s * (rampHalfW - 0.65);
      const xB = rampCenterX + s * (rampHalfW - 0.85);
      deckRamps.push({
        id: spec.id,
        kind: "side",
        label: spec.label,
        fromDeck: spec.fromDeck,
        toDeck: spec.toDeck,
        sideSign: s,
        entryBay: spec.entryBay,
        exitBay: spec.exitBay,
        zEntryStart,
        zSlopeStart,
        zSlopeEnd,
        zExitEnd,
        centerX: rampCenterX,
        width: rampWidth,
        minX: Math.min(xA, xB),
        maxX: Math.max(xA, xB),
        getY: getRampY,
        getSlope: getRampSlope,
      });
    }

    root.add(rampRoot);
  }

  // Fixed-structure material clones (share identical textures, zero extra VRAM) so towers, caissons,
  // anchorages, and concrete approach piers stay rigidly grounded while the entire suspended span sways in the wind!
  const fixedMats = {
    ...mats,
    steel: mats.steel.clone(),
    concrete: mats.concrete.clone(),
    tideConcrete: mats.tideConcrete.clone(),
    darkSteel: mats.darkSteel.clone(),
    fenderDark: mats.fenderDark.clone(),
    beaconRed: mats.beaconRed, // shared blinking aviation beacon on tower tops
  };

  // ── 2. Two Monumental Art-Deco Towers ──
  const towers = [
    buildSuspensionTower(-halfMain, p, effectiveTrussD, fixedMats),
    buildSuspensionTower(halfMain, p, effectiveTrussD, fixedMats),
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

  // ── 4. Paired Vertical Suspender Ropes + Cast-Steel Cable Bands (Clear of Both +X and -X Side Ramp Portals!) ──
  const suspNodes = deckBays.filter((bay) => bay.zone !== "approach" && Math.abs(Math.abs(bay.z) - halfMain) >= 8);
  const ropeGeo = new THREE.CylinderGeometry(0.085, 0.085, 1, 8);
  const bandGeo = new THREE.CylinderGeometry(p.cableRadius + 0.16, p.cableRadius + 0.16, 1.05, 12);
  bandGeo.rotateX(Math.PI / 2);

  const activeSuspPairs = [];
  for (const bay of suspNodes) {
    for (const s of [-1, 1]) {
      const f = bay.flags;
      if (s === 1 && (f.openTopPlusX || f.openBottomPlusX)) continue;
      if (s === -1 && (f.openTopMinusX || f.openBottomMinusX)) continue;
      activeSuspPairs.push({ bay, s });
    }
  }

  const ropeInst = new THREE.InstancedMesh(ropeGeo, mats.suspenderSteel, activeSuspPairs.length * 2);
  const bandInst = new THREE.InstancedMesh(bandGeo, mats.darkSteel, activeSuspPairs.length);
  ropeInst.castShadow = true;

  const dummy = new THREE.Object3D();
  const suspenders = [];
  const bandMeta = [];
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
    bandInst.setMatrixAt(bandIdx, dummy.matrix);
    bandMeta.push({ bayIndex: bay.index, instanceId: bandIdx, side: s, z });
    bandIdx++;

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
    buildAnchorage(-suspHalfLen, -1, getDeckY(-suspHalfLen), effectiveTrussD, p, fixedMats),
    buildAnchorage(suspHalfLen, 1, getDeckY(suspHalfLen), effectiveTrussD, p, fixedMats),
  ];
  anchorages.forEach((a) => root.add(a));

  const viaducts = [
    buildApproachPiers(-suspHalfLen, -totalHalfLen, getDeckY, effectiveTrussD, p, fixedMats),
    buildApproachPiers(suspHalfLen, totalHalfLen, getDeckY, effectiveTrussD, p, fixedMats),
  ];
  viaducts.forEach((v) => root.add(v));

  // ── 6. Median Twin-Arm Cobra-Head Streetlamps (Omitted inside Open Median Crossover Gaps!) ──
  const lampBays = deckBays.filter((bay, i) => i % 2 === 0 && !bay.flags.openMedianTop);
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
    [-suspHalfLen - 32, -halfMain * 0.82, halfMain * 0.82, suspHalfLen + 32],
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
    [fixedMats.steel, fixedMats.concrete, fixedMats.tideConcrete, fixedMats.darkSteel, fixedMats.fenderDark].forEach(
      (m) => m.dispose()
    );
  }

  function attachWindSway(windSway) {
    if (!windSway) return;
    Object.values(mats).forEach((m) => windSway.attachToMaterial(m));
    // Also attach to any gantry sign canvas materials created inside the gantries group
    gantries.traverse((obj) => {
      if (obj.isMesh && obj.material && obj.material !== mats.galvanized) {
        windSway.attachToMaterial(obj.material);
      }
    });
  }

  // Exact underside clearance of the lowest steel stiffening truss (at towers & at midspan)
  const deckUndersideTowerY = getDeckY(halfMain, "top") - effectiveTrussD - 0.35;
  const deckUndersideMidY = getDeckY(0, "top") - effectiveTrussD - 0.35;

  return {
    root,
    params: p,
    effectiveTrussD,
    lowerDeckOffsetY,
    centerSlot: slot,
    deckBays,
    deckRamps,
    medianOpenZones,
    towers,
    mainCables,
    suspenders,
    ropeInst,
    bandInst,
    bandMeta,
    poleInst,
    bulbInst,
    lampBays,
    gantries,
    rampRoot,
    anchorages,
    viaducts,
    mats,
    getDeckY,
    getDeckSlope,
    getMainCableY,
    getLaneX: (sideSign, laneIdx) => getLaneCenterX(p.deckWidth, p.lanesPerDirection, sideSign, laneIdx),
    attachWindSway,
    suspHalfLen,
    deckUndersideTowerY,
    deckUndersideMidY,
    totalLength: totalHalfLen * 2,
    totalHalfLen,
    stats: {
      totalLengthMeters: Math.round(totalHalfLen * 2),
      mainSpanMeters: p.mainSpan,
      towerHeightMeters: p.towerHeight,
      bayCount: deckBays.length,
      centerRampCount: deckRamps.filter((r) => r.kind === "center").length,
      sideRampCount: deckRamps.filter((r) => r.kind === "side").length,
      rampCount: deckRamps.length,
      crossoverCount: medianOpenZones.length,
      suspenderCount: suspenders.length,
      decks: p.doubleDeck ? 2 : 1,
      triangles: Math.round(triangles),
    },
    dispose,
  };
}
