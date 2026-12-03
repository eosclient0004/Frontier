import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  createAsphaltTextureSet,
  createStructuralSteelTextureSet,
  createConcreteTextureSet,
  createSteelCableTextureSet,
  createHighwaySignTexture,
} from "./ProceduralTextures.js";

/*==========================================================================================================================================
  100% PROCEDURAL MEGA-SUSPENSION BRIDGE GENERATOR (LEVEL 1 ARCHITECTURE)
  - Parametric engineering dimensions (main span, side span, tower height, deck width, truss depth, cable sag, weathering, paint color)
  - Segmented modular 16m deck bays (deckBays[]) with independent THREE.Groups ready for seismic sway, torsional buckling, snapping & faults
  - Full 3D under-deck Warren stiffening truss, Art-Deco stepped steel towers, concrete marine caissons, exact parabolic cables & suspenders
==========================================================================================================================================*/

export const DEFAULT_BRIDGE_PARAMS = {
  mainSpan: 448,          // m between main towers (divisible by bayLength=16 -> 28 main bays)
  sideSpan: 176,          // m each side span (11 bays per side)
  approachLength: 144,    // m concrete viaduct approach on each shore (9 bays per shore)
  bayLength: 16,          // m structural module length
  deckWidth: 34,          // m total roadway + barriers width (6 highway lanes)
  walkwayWidth: 2.5,      // m pedestrian walkway cantilevered on each side
  deckClearance: 48,      // m deck elevation above water at towers
  deckCamber: 6.5,        // m parabolic arch rise at midspan
  towerHeight: 168,       // m total tower saddle height above water
  trussDepth: 6.8,        // m under-deck Warren stiffening truss height
  cableRadius: 0.56,      // m main suspension cable radius (1.12m diameter!)
  paintColor: "#b83c24",  // International Orange default (Golden Gate iconic steel)
  weathering: 0.35,       // 0..1 rust/wear/tire tracks
  lanesPerDirection: 3,   // 6 lanes total
};

function normalizeGeo(raw) {
  const g = raw.index ? raw.toNonIndexed() : raw.clone();
  if (!g.getAttribute("normal")) g.computeVertexNormals();
  if (!g.getAttribute("uv")) {
    const count = g.getAttribute("position").count;
    g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  // Keep only position, normal, uv so mergeGeometries never mismatches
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

// ── Build Reusable Modular 16m Deck Bay Geometry Set (4 Materials -> ultra-fast + individually deformable!) ──
function buildBayGeometryTemplates(p) {
  const L = p.bayLength;
  const W = p.deckWidth;
  const halfW = W / 2;
  const walkW = p.walkwayWidth;
  const trussD = p.trussDepth;
  const trussX = halfW + 0.35;
  const slabThick = 0.85;

  // 1. Asphalt Roadway Slab (UV oriented so U = across deck width, V = along bay length)
  const asphaltGeo = new THREE.BoxGeometry(W - 0.6, slabThick, L);
  asphaltGeo.translate(0, -slabThick / 2, 0);

  // 2. Concrete Elements (Jersey center median, outer curb barriers, cantilevered sidewalks)
  const concreteParts = [];
  const njShape = createJerseyBarrierProfile(1.18, 0.78, 0.24);
  const njExt = new THREE.ExtrudeGeometry(njShape, { depth: L, bevelEnabled: false });
  njExt.translate(0, 0, -L / 2);
  concreteParts.push(njExt);

  // Outer curbs & crash barriers
  const outerBarrier = createJerseyBarrierProfile(1.05, 0.65, 0.26);
  for (const s of [-1, 1]) {
    const ob = new THREE.ExtrudeGeometry(outerBarrier, { depth: L, bevelEnabled: false });
    ob.translate(s * (halfW - 0.38), 0, -L / 2);
    concreteParts.push(ob);
    // Cantilevered pedestrian sidewalk deck
    concreteParts.push(boxGeo(walkW, 0.34, L, s * (halfW + walkW / 2), 0.12, 0));
  }
  const concreteGeo = safeMerge(concreteParts);

  // 3. Painted Structural Steel (Full 3D Warren Stiffening Truss, Floor Beams, Wind Cross-Bracing, Walkway Railings)
  const steelParts = [];
  const topY = -0.65;
  const botY = -trussD;

  // Twin side trusses (Upper chord, Lower chord, Verticals, Warren W-diagonals, Gusset plates)
  for (const s of [-1, 1]) {
    const x = s * trussX;
    // Upper & lower box chords
    steelParts.push(boxGeo(0.95, 0.85, L, x, topY, 0));
    steelParts.push(boxGeo(0.95, 0.85, L, x, botY, 0));

    // Vertical truss posts (start, middle, end)
    for (const zp of [-L / 2 + 0.28, 0, L / 2 - 0.28]) {
      steelParts.push(boxGeo(0.68, trussD - 0.6, 0.62, x, (topY + botY) / 2, zp));
      // Gusset plates at top & bottom chord intersections
      steelParts.push(boxGeo(1.08, 1.35, 1.45, x, topY - 0.35, zp));
      steelParts.push(boxGeo(1.08, 1.35, 1.45, x, botY + 0.35, zp));
    }

    // Warren diagonal web struts (chevron W-truss per bay)
    const pA = new THREE.Vector3(x, botY + 0.3, -L / 2 + 0.3);
    const pB = new THREE.Vector3(x, topY - 0.3, 0);
    const pC = new THREE.Vector3(x, botY + 0.3, L / 2 - 0.3);
    steelParts.push(strutBetween(pA, pB, 0.56, 0.52));
    steelParts.push(strutBetween(pB, pC, 0.56, 0.52));

    // Secondary opposing tension diagonals for heavy suspension rigidity
    const pD = new THREE.Vector3(x, topY - 0.3, -L / 2 + 0.3);
    const pE = new THREE.Vector3(x, botY + 0.3, 0);
    const pF = new THREE.Vector3(x, topY - 0.3, L / 2 - 0.3);
    steelParts.push(strutBetween(pD, pE, 0.34, 0.34));
    steelParts.push(strutBetween(pE, pF, 0.34, 0.34));

    // Cantilever sidewalk brackets underneath walkways (every 4m)
    for (const zb of [-6, -2, 2, 6]) {
      const b1 = new THREE.Vector3(x, topY - 1.5, zb);
      const b2 = new THREE.Vector3(s * (halfW + walkW - 0.15), -0.05, zb);
      steelParts.push(strutBetween(b1, b2, 0.26, 0.28));
    }

    // Pedestrian Guardrail along outer walkway edge
    const railX = s * (halfW + walkW - 0.14);
    steelParts.push(boxGeo(0.16, 0.12, L, railX, 1.42, 0)); // top handrail
    steelParts.push(boxGeo(0.12, 0.1, L, railX, 0.42, 0));  // lower rail
    for (let zr = -L / 2 + 0.8; zr <= L / 2 - 0.4; zr += 1.6) {
      const isMain = Math.abs(zr % 4) < 0.9;
      steelParts.push(boxGeo(isMain ? 0.18 : 0.08, 1.25, isMain ? 0.18 : 0.08, railX, 0.84, zr));
    }
  }

  // Transverse Floor I-Beams under deck (every 4m) + Bottom Cross-Beams
  for (const zf of [-6, -2, 2, 6]) {
    steelParts.push(boxGeo(trussX * 2, 0.95, 0.42, 0, topY - 0.45, zf));
  }
  for (const zb of [-L / 2 + 0.3, 0, L / 2 - 0.3]) {
    steelParts.push(boxGeo(trussX * 2, 0.65, 0.55, 0, botY, zb));
  }

  // Under-deck Horizontal Wind X-Bracing across bottom truss plane
  steelParts.push(strutBetween(new THREE.Vector3(-trussX, botY, -L / 2 + 0.4), new THREE.Vector3(trussX, botY, L / 2 - 0.4), 0.38, 0.32));
  steelParts.push(strutBetween(new THREE.Vector3(trussX, botY, -L / 2 + 0.4), new THREE.Vector3(-trussX, botY, L / 2 - 0.4), 0.38, 0.32));

  // Longitudinal Deck Stringers underneath asphalt
  for (const xs of [-halfW * 0.66, -halfW * 0.33, 0, halfW * 0.33, halfW * 0.66]) {
    steelParts.push(boxGeo(0.32, 0.72, L, xs, topY - 0.4, 0));
  }

  const steelGeo = safeMerge(steelParts);

  // 4. Dark Hardware (Expansion Joint Plates, Suspender Clevis Anchors, Under-Deck Maintenance Catwalk)
  const darkParts = [];
  darkParts.push(boxGeo(W - 0.5, 0.06, 0.42, 0, 0.02, L / 2 - 0.21));
  for (const s of [-1, 1]) {
    darkParts.push(boxGeo(0.75, 0.75, 1.1, s * (halfW + 1.05), topY + 0.35, 0));
  }
  // Under-deck maintenance inspection catwalk along centerline
  darkParts.push(boxGeo(2.1, 0.14, L, 0, botY + 0.38, 0));
  const darkGeo = safeMerge(darkParts);

  return { asphaltGeo, concreteGeo, steelGeo, darkGeo };
}

// ── Build One Monumental Stepped Art-Deco Suspension Tower + Underwater Concrete Caisson ──
function buildSuspensionTower(zPos, p, mats) {
  const group = new THREE.Group();
  group.position.set(0, 0, zPos);

  const legX = p.deckWidth / 2 + 1.05;
  const pierTopY = 14;
  const towerTopY = p.towerHeight;
  const deckY = p.deckClearance;

  // 1. Concrete Marine Pier & Submerged Caisson with Cutwater Noses
  const pierParts = [];
  // Massive submerged plinth
  pierParts.push(boxGeo(legX * 2 + 16, 22, 18, 0, -4, 0));
  // Tapered upper pier body above waterline
  pierParts.push(boxGeo(legX * 2 + 12, 12, 14, 0, 8, 0));
  // Cutwater prow triangles / octagonal noses on East/West ends for marine current deflection
  for (const s of [-1, 1]) {
    const prow = new THREE.CylinderGeometry(7.2, 8.6, 24, 6);
    prow.translate(s * (legX + 7.2), -2, 0);
    pierParts.push(prow);
    // Raised concrete pedestal under each steel tower leg
    pierParts.push(boxGeo(10.8, 4.5, 12.2, s * legX, pierTopY + 1.8, 0));
  }
  const pierMesh = new THREE.Mesh(safeMerge(pierParts), mats.tideConcrete);
  pierMesh.castShadow = true;
  pierMesh.receiveShadow = true;
  group.add(pierMesh);

  // Protective dark marine rubber/timber fender collar right at waterline (y = 0.8..3.4)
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

  // 2. Stepped Art-Deco Twin Steel Tower Legs + Cross-Struts + Arched Haunches
  const steelParts = [];
  const baseY = pierTopY + 3.6;
  const steelH = towerTopY - baseY;

  // 4 Stepped Art-Deco tiers from pier up to saddle crown
  const tiers = [
    { t0: 0.0, t1: 0.28, wx: 7.4, wz: 9.8 },
    { t0: 0.28, t1: 0.56, wx: 6.4, wz: 8.2 },
    { t0: 0.56, t1: 0.82, wx: 5.5, wz: 6.7 },
    { t0: 0.82, t1: 1.0, wx: 4.7, wz: 5.4 },
  ];

  for (const s of [-1, 1]) {
    const lx = s * legX;
    // Heavy bolted steel base shoe plate on concrete pedestal
    steelParts.push(boxGeo(9.2, 1.4, 11.2, lx, baseY + 0.7, 0));

    for (const tier of tiers) {
      const y0 = baseY + tier.t0 * steelH;
      const y1 = baseY + tier.t1 * steelH;
      const h = y1 - y0;
      const ym = (y0 + y1) / 2;

      // Main box shaft
      steelParts.push(boxGeo(tier.wx, h, tier.wz, lx, ym, 0));

      // Art-Deco vertical stepped fluted pilasters on outer & inner faces
      steelParts.push(boxGeo(tier.wx + 1.05, h - 0.6, tier.wz * 0.58, lx, ym, 0));
      steelParts.push(boxGeo(tier.wx * 0.6, h - 0.6, tier.wz + 1.15, lx, ym, 0));

      // Horizontal setback cornice molding collar at tier top
      steelParts.push(boxGeo(tier.wx + 1.5, 0.95, tier.wz + 1.5, lx, y1 - 0.35, 0));
    }
  }

  // Horizontal Portal Cross-Struts ABOVE the roadway (4 dramatic Art-Deco portal beams)
  const upperStart = deckY + 26;
  const upperEnd = towerTopY - 8;
  const portalCount = 4;
  for (let i = 0; i < portalCount; i++) {
    const f = i / (portalCount - 1);
    const py = upperStart + f * (upperEnd - upperStart);
    const strutH = 6.2 - f * 1.1;
    const strutD = 4.6 - f * 0.9;
    const spanW = legX * 2 - 4.4;

    // Main horizontal portal box girder
    steelParts.push(boxGeo(spanW, strutH, strutD, 0, py, 0));
    // Recessed horizontal Art-Deco flange bands
    steelParts.push(boxGeo(spanW, 1.1, strutD + 0.9, 0, py + strutH * 0.45, 0));
    steelParts.push(boxGeo(spanW, 1.1, strutD + 0.9, 0, py - strutH * 0.45, 0));
    // Vertical decorative ribs across portal face
    for (let rx = -spanW * 0.38; rx <= spanW * 0.38; rx += spanW * 0.19) {
      steelParts.push(boxGeo(0.75, strutH - 0.5, strutD + 0.65, rx, py, 0));
    }
    // Diagonal Art-Deco corner haunches tying portal cleanly into tower legs
    for (const s of [-1, 1]) {
      const h1 = new THREE.Vector3(s * (legX - 2.6), py - strutH * 0.5 - 5.2, 0);
      const h2 = new THREE.Vector3(s * (legX - 8.2), py - strutH * 0.3, 0);
      steelParts.push(strutBetween(h1, h2, strutD * 0.72, 2.1));
    }
  }

  // Lower Deck-Support Girder & Under-Deck X-Bracing between Tower Legs down to Pier
  const deckSupportY = deckY - p.trussDepth - 0.9;
  steelParts.push(boxGeo(legX * 2 - 4.5, 4.4, 5.2, 0, deckSupportY, 0));
  const midLowY = (baseY + deckSupportY) * 0.5;
  steelParts.push(boxGeo(legX * 2 - 4.8, 3.2, 4.2, 0, midLowY, 0));

  // Heavy steel X-bracing diagonals beneath the deck
  for (const [ya, yb] of [[baseY + 2, midLowY], [midLowY, deckSupportY]]) {
    steelParts.push(strutBetween(new THREE.Vector3(-legX + 3.2, ya, 0), new THREE.Vector3(legX - 3.2, yb, 0), 1.45, 1.65));
    steelParts.push(strutBetween(new THREE.Vector3(legX - 3.2, ya, 0), new THREE.Vector3(-legX + 3.2, yb, 0), 1.45, 1.65));
  }

  const towerSteelMesh = new THREE.Mesh(safeMerge(steelParts), mats.steel);
  towerSteelMesh.castShadow = true;
  towerSteelMesh.receiveShadow = true;
  group.add(towerSteelMesh);

  // 3. Cast-Steel Main Cable Saddles & Aviation Warning Beacons at Tower Crown
  const saddleParts = [];
  const beacons = [];
  for (const s of [-1, 1]) {
    const lx = s * legX;
    // Saddle housing block + curved cable trough
    saddleParts.push(boxGeo(3.6, 2.8, 6.2, lx, towerTopY + 0.6, 0));
    const cap = new THREE.CylinderGeometry(1.7, 1.9, 6.4, 12, 1, false, 0, Math.PI);
    cap.rotateZ(Math.PI / 2);
    cap.rotateY(Math.PI / 2);
    cap.translate(lx, towerTopY + 1.8, 0);
    saddleParts.push(cap);
    // Lightning arrestor mast + aviation warning beacon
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

// ── Build Monumental Shoreline Concrete Cable Anchorage Block ──
function buildAnchorage(zPos, dirSign, deckY, p, mats) {
  const group = new THREE.Group();
  group.position.set(0, 0, zPos);

  const legX = p.deckWidth / 2 + 1.05;
  const parts = [];
  const totalH = deckY + 14;
  // Massive main concrete gravity block flanking the roadway
  parts.push(boxGeo(p.deckWidth + 16, deckY - p.trussDepth + 14, 34, 0, (deckY - p.trussDepth - 14) / 2, dirSign * 14));
  // Left & Right tall cable splay pylon housings rising above deck level
  for (const s of [-1, 1]) {
    parts.push(boxGeo(9.5, totalH + 14, 32, s * (legX + 1.2), (totalH - 14) / 2, dirSign * 14));
    // Stepped Art-Deco buttress pilasters
    parts.push(boxGeo(11.2, totalH * 0.72, 18, s * (legX + 1.4), (totalH * 0.72 - 14) / 2, dirSign * 18));
  }
  // Dramatic overhead concrete portal arch framing the highway entrance
  parts.push(boxGeo(p.deckWidth + 12, 4.6, 8.5, 0, deckY + 11.5, dirSign * 4));

  const mesh = new THREE.Mesh(safeMerge(parts), mats.concrete);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  // Dark recessed steel cable splay portals where the main cables enter the anchorage
  const portalParts = [];
  for (const s of [-1, 1]) {
    portalParts.push(boxGeo(3.2, 4.2, 2.2, s * legX, deckY + 2.5, -dirSign * 2.5));
  }
  const portalMesh = new THREE.Mesh(safeMerge(portalParts), mats.darkSteel);
  group.add(portalMesh);

  return group;
}

// ── Build Concrete Hammerhead Viaduct Piers for Approach Spans ──
function buildApproachPiers(startZ, endZ, getDeckY, p, mats) {
  const group = new THREE.Group();
  const dir = endZ > startZ ? 1 : -1;
  const dist = Math.abs(endZ - startZ);
  const step = 36;
  const pierParts = [];

  for (let d = 32; d <= dist - 12; d += step) {
    const z = startZ + dir * d;
    const dy = getDeckY(z) - p.trussDepth - 0.4;
    const h = dy + 16;
    // Twin tapered concrete columns + hammerhead cross-cap beam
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
  const signTexA = createHighwaySignTexture({ route: "101", title: "BAY CROSSING", subtitle: "MAIN SPAN  ·  6 EXPRESS LANES" });
  const signTexB = createHighwaySignTexture({ route: "01", title: "NORTH TUNNEL", subtitle: "SEISMIC ZONE  ·  MAINTAIN SPEED" });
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
    // Overhead truss span
    frameParts.push(boxGeo(p.deckWidth + 0.8, 0.38, 0.38, 0, h - 0.2, 0));
    frameParts.push(boxGeo(p.deckWidth + 0.8, 0.38, 0.38, 0, h - 0.2, 1.3));
    frameParts.push(boxGeo(p.deckWidth + 0.8, 0.38, 0.38, 0, h - 1.6, 0));
    frameParts.push(boxGeo(p.deckWidth + 0.8, 0.38, 0.38, 0, h - 1.6, 1.3));

    const frameMesh = new THREE.Mesh(safeMerge(frameParts), mats.galvanized);
    frameMesh.castShadow = true;
    g.add(frameMesh);

    // Two overhead green reflective highway signs (one per direction)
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
  // Snap spans cleanly to integer multiples of bayLength so every joint aligns flush
  const mainBays = Math.max(12, Math.round(p.mainSpan / p.bayLength) | 0);
  const evenMainBays = mainBays % 2 === 0 ? mainBays : mainBays + 1;
  const sideBays = Math.max(6, Math.round(p.sideSpan / p.bayLength) | 0);
  const appBays = Math.max(4, Math.round(p.approachLength / p.bayLength) | 0);

  p.mainSpan = evenMainBays * p.bayLength;
  p.sideSpan = sideBays * p.bayLength;
  p.approachLength = appBays * p.bayLength;

  const halfMain = p.mainSpan / 2;
  const suspHalfLen = halfMain + p.sideSpan;
  const totalHalfLen = suspHalfLen + p.approachLength;
  const cableX = p.deckWidth / 2 + 1.05;

  // Exact Parabolic Deck Camber & Slope
  function getDeckY(z) {
    const u = Math.min(1, Math.abs(z) / totalHalfLen);
    // Smooth parabolic crown peaking at midspan z=0, dipping gracefully to approaches
    const crown = p.deckCamber * (1 - u * u * 1.45);
    return p.deckClearance + crown;
  }
  function getDeckSlope(z) {
    const eps = 0.25;
    return (getDeckY(z + eps) - getDeckY(z - eps)) / (2 * eps);
  }

  // Exact Suspension Main Cable Elevation Profile (Main Span + Side Spans into Anchorages)
  const saddleY = p.towerHeight + 1.2;
  const midCableY = getDeckY(0) + 3.4;
  const anchorCableY = getDeckY(suspHalfLen) + 2.6;

  function getMainCableY(z) {
    const az = Math.abs(z);
    if (az <= halfMain) {
      const t = az / halfMain; // 0 at center, 1 at tower
      return midCableY + (saddleY - midCableY) * (t * t);
    }
    const t = Math.min(1, (az - halfMain) / p.sideSpan); // 0 at tower, 1 at anchorage
    // Realistic sagged side-span catenary approximation
    const linear = saddleY * (1 - t) + anchorCableY * t;
    const sag = 11.5 * Math.sin(t * Math.PI);
    return linear - sag;
  }

  // ── Synthesize 100% Procedural PBR Materials ──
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
  };

  const root = new THREE.Group();
  root.name = "Level1_ProceduralSuspensionBridge";

  // ── 1. Modular Articulated Deck Bays (every 16m bay is an independent THREE.Group!) ──
  const bayTemplates = buildBayGeometryTemplates(p);
  const deckGroup = new THREE.Group();
  deckGroup.name = "ModularDeckBays";
  const deckBays = [];

  const totalBays = evenMainBays + sideBays * 2 + appBays * 2;
  const startZ = -totalHalfLen + p.bayLength / 2;

  for (let i = 0; i < totalBays; i++) {
    const z = startZ + i * p.bayLength;
    const y = getDeckY(z);
    const slope = getDeckSlope(z);
    const zone = Math.abs(z) <= halfMain ? "main" : Math.abs(z) <= suspHalfLen ? "side" : "approach";

    const bayGroup = new THREE.Group();
    bayGroup.position.set(0, y, z);
    bayGroup.rotation.x = -Math.atan(slope);

    const mAsph = new THREE.Mesh(bayTemplates.asphaltGeo, mats.asphalt);
    mAsph.receiveShadow = true;
    bayGroup.add(mAsph);

    const mConc = new THREE.Mesh(bayTemplates.concreteGeo, mats.concrete);
    mConc.castShadow = true;
    mConc.receiveShadow = true;
    bayGroup.add(mConc);

    const mSteel = new THREE.Mesh(bayTemplates.steelGeo, mats.steel);
    mSteel.castShadow = true;
    mSteel.receiveShadow = true;
    bayGroup.add(mSteel);

    const mDark = new THREE.Mesh(bayTemplates.darkGeo, mats.darkSteel);
    bayGroup.add(mDark);

    deckGroup.add(bayGroup);
    deckBays.push({
      index: i,
      zone,
      z,
      baseY: y,
      basePitch: -Math.atan(slope),
      group: bayGroup,
    });
  }
  root.add(deckGroup);

  // ── 2. Two Monumental Art-Deco Towers ──
  const towers = [
    buildSuspensionTower(-halfMain, p, mats),
    buildSuspensionTower(halfMain, p, mats),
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

  // ── 4. Paired Vertical Suspender Ropes + Cast-Steel Cable Bands (Instanced for 60 FPS!) ──
  const suspNodes = [];
  for (const bay of deckBays) {
    if (bay.zone === "approach") continue;
    // Skip suspender right inside tower shafts
    if (Math.abs(Math.abs(bay.z) - halfMain) < 8) continue;
    suspNodes.push(bay);
  }

  const ropeGeo = new THREE.CylinderGeometry(0.085, 0.085, 1, 8);
  const bandGeo = new THREE.CylinderGeometry(p.cableRadius + 0.16, p.cableRadius + 0.16, 1.05, 12);
  bandGeo.rotateX(Math.PI / 2);

  const ropeInst = new THREE.InstancedMesh(ropeGeo, mats.suspenderSteel, suspNodes.length * 4);
  const bandInst = new THREE.InstancedMesh(bandGeo, mats.darkSteel, suspNodes.length * 2);
  ropeInst.castShadow = true;

  const dummy = new THREE.Object3D();
  const suspenders = [];
  let ropeIdx = 0;
  let bandIdx = 0;

  for (const bay of suspNodes) {
    const z = bay.z;
    const cy = getMainCableY(z);
    const dy = bay.baseY - 0.35;
    const len = Math.max(1.0, cy - dy);
    const slope = (getMainCableY(z + 0.5) - getMainCableY(z - 0.5));

    for (const s of [-1, 1]) {
      const x = s * cableX;
      // Cast-steel cable band collar aligned to main cable tangent
      dummy.position.set(x, cy, z);
      dummy.rotation.set(-Math.atan(slope), 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      bandInst.setMatrixAt(bandIdx++, dummy.matrix);

      // Paired twin suspender ropes spaced 0.36m apart along Z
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
  }
  ropeInst.instanceMatrix.needsUpdate = true;
  bandInst.instanceMatrix.needsUpdate = true;
  root.add(ropeInst);
  root.add(bandInst);

  // ── 5. Shoreline Concrete Anchorages & Concrete Approach Viaduct Piers ──
  const anchorages = [
    buildAnchorage(-suspHalfLen, -1, getDeckY(-suspHalfLen), p, mats),
    buildAnchorage(suspHalfLen, 1, getDeckY(suspHalfLen), p, mats),
  ];
  anchorages.forEach((a) => root.add(a));

  const viaducts = [
    buildApproachPiers(-suspHalfLen, -totalHalfLen, getDeckY, p, mats),
    buildApproachPiers(suspHalfLen, totalHalfLen, getDeckY, p, mats),
  ];
  viaducts.forEach((v) => root.add(v));

  // ── 6. Median Twin-Arm Cobra-Head Streetlamps (Instanced) ──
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

  // ── 8. Center-Span Maritime Navigation Channel Marker Lights ──
  const navMidY = getDeckY(0) - p.trussDepth - 0.6;
  for (const s of [-1, 1]) {
    const navLight = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), mats.navGreen);
    navLight.position.set(s * (p.deckWidth / 2 + 0.7), navMidY, 0);
    root.add(navLight);
  }

  // Compute real stats for HUD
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
    deckBays,
    towers,
    mainCables,
    suspenders,
    ropeInst,
    anchorages,
    viaducts,
    mats,
    getDeckY,
    getMainCableY,
    totalLength: totalHalfLen * 2,
    stats: {
      totalLengthMeters: Math.round(totalHalfLen * 2),
      mainSpanMeters: p.mainSpan,
      towerHeightMeters: p.towerHeight,
      bayCount: deckBays.length,
      suspenderCount: suspenders.length,
      triangles: Math.round(triangles),
    },
    dispose,
  };
}
