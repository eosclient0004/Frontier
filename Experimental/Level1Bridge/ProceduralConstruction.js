import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL RANDOM HIGHWAY CONSTRUCTION / ROADWORK ZONE GENERATOR
  Places realistic lane closures across Top & Bottom decks with:
  - Reflective orange cone tapers & striped Jersey crash barricades
  - Flashing amber LED arrow-board trailers guiding traffic to merge
  - Arched weather-dome work canopies over asphalt trench repair plates
  - Parked yellow highway utility trucks with pulsing amber roof beacons + portable work floodlight towers
==========================================================================================================================================*/

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createStripeBarrierTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#f2f4f7";
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = "#f97316";
  for (let x = -64; x < 320; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 24, 0);
    ctx.lineTo(x + 8, 64);
    ctx.lineTo(x - 16, 64);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createArrowBoardTexture(mergeSign) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#121316";
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 120);

  // LED dot-matrix chevrons pointing toward open merge direction
  ctx.fillStyle = "#fbbf24";
  const dir = mergeSign >= 0 ? 1 : -1;
  const chevrons = [66, 128, 190];
  for (const cx of chevrons) {
    for (let dy = -34; dy <= 34; dy += 11) {
      const px = cx - Math.abs(dy) * 0.65 * dir;
      ctx.beginPath();
      ctx.arc(px, 64 + dy, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px + 12 * dir, 64 + dy, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildCone(mats) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), mats.rubber);
  base.position.y = 0.03;
  g.add(base);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.78, 10), mats.orange);
  cone.position.y = 0.44;
  g.add(cone);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.115, 0.14, 10), mats.reflective);
  collar.position.y = 0.52;
  g.add(collar);
  return g;
}

function buildWorkUtilityTruck(mats) {
  const g = new THREE.Group();
  // Chassis & yellow cab
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.55, 6.2), mats.darkMetal);
  chassis.position.set(0, 0.62, 0);
  g.add(chassis);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.55, 2.2), mats.workYellow);
  cab.position.set(0, 1.62, 1.75);
  cab.castShadow = true;
  g.add(cab);

  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.68, 1.85), mats.glass);
  glass.position.set(0, 1.88, 1.85);
  g.add(glass);

  // Open steel flatbed with hazard striping + stacked tools/pipes
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.72, 3.6), mats.workYellow);
  bed.position.set(0, 1.24, -1.15);
  bed.castShadow = true;
  g.add(bed);

  const pipeGeo = new THREE.CylinderGeometry(0.16, 0.16, 3.1, 8);
  pipeGeo.rotateX(Math.PI / 2);
  for (const px of [-0.55, 0, 0.55]) {
    const pipe = new THREE.Mesh(pipeGeo, mats.steelPlate);
    pipe.position.set(px, 1.68, -1.15);
    g.add(pipe);
  }

  // 4 Heavy Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.32, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  for (const wx of [-1.06, 1.06]) {
    for (const wz of [-1.9, 1.85]) {
      const w = new THREE.Mesh(wheelGeo, mats.rubber);
      w.position.set(wx, 0.46, wz);
      g.add(w);
    }
  }

  // Pulsing amber roof strobe bar
  const strobe = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 0.28), mats.amberGlow);
  strobe.position.set(0, 2.52, 1.65);
  g.add(strobe);

  return g;
}

// Arched Ribbed Weather-Dome Work Shelter over roadwork repair zone
function buildDomeWorkCanopy(width, length, mats) {
  const g = new THREE.Group();
  const radius = width * 0.48;
  // Translucent arched ribbed PVC work-dome canopy
  const canopyGeo = new THREE.CylinderGeometry(radius, radius, length, 14, 1, true, -Math.PI / 2, Math.PI);
  canopyGeo.rotateZ(Math.PI / 2);
  canopyGeo.rotateY(Math.PI / 2);
  const canopy = new THREE.Mesh(canopyGeo, mats.domeCanopy);
  canopy.position.set(0, 1.45, 0);
  canopy.castShadow = true;
  g.add(canopy);

  // Orange safety stripe trim ribs arching across the dome
  const ribGeo = new THREE.TorusGeometry(radius + 0.04, 0.075, 8, 16, Math.PI);
  for (let z = -length / 2; z <= length / 2 + 0.01; z += length / 4) {
    const rib = new THREE.Mesh(ribGeo, mats.orange);
    rib.position.set(0, 1.45, z);
    g.add(rib);
  }

  // Side support legs anchoring the dome to the asphalt
  for (const sx of [-radius, radius]) {
    for (const sz of [-length / 2, 0, length / 2]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.5, 0.14), mats.darkMetal);
      leg.position.set(sx, 0.75, sz);
      g.add(leg);
    }
  }

  // Heavy steel roadwork trench plate underneath the dome
  const plate = new THREE.Mesh(new THREE.BoxGeometry(width * 0.78, 0.08, length * 0.84), mats.steelPlate);
  plate.position.set(0, 0.04, 0);
  g.add(plate);

  return g;
}

export function generateConstructionZones(bridge, { count = 4, seed = 2026 } = {}) {
  const rng = mulberry32(seed);
  const root = new THREE.Group();
  root.name = "ProceduralRoadworkZones";

  const stripeTex = createStripeBarrierTexture();
  const arrowRightTex = createArrowBoardTexture(1);
  const arrowLeftTex = createArrowBoardTexture(-1);

  const mats = {
    orange: new THREE.MeshStandardMaterial({ color: "#f97316", roughness: 0.42, metalness: 0.05 }),
    reflective: new THREE.MeshStandardMaterial({ color: "#f8fafc", emissive: "#e2e8f0", emissiveIntensity: 0.45, roughness: 0.25 }),
    rubber: new THREE.MeshStandardMaterial({ color: "#1a1c20", roughness: 0.9 }),
    barrier: new THREE.MeshStandardMaterial({ map: stripeTex, roughness: 0.58, metalness: 0.04 }),
    workYellow: new THREE.MeshStandardMaterial({ color: "#eab308", roughness: 0.42, metalness: 0.25 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: "#2b2f38", roughness: 0.5, metalness: 0.72 }),
    steelPlate: new THREE.MeshStandardMaterial({ color: "#525864", roughness: 0.55, metalness: 0.78 }),
    glass: new THREE.MeshStandardMaterial({ color: "#1b2430", roughness: 0.14, metalness: 0.75 }),
    amberGlow: new THREE.MeshStandardMaterial({ color: "#fde68a", emissive: new THREE.Color("#f59e0b"), emissiveIntensity: 4.5, roughness: 0.2 }),
    floodGlow: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: new THREE.Color("#fff5d6"), emissiveIntensity: 4.2, roughness: 0.2 }),
    arrowRight: new THREE.MeshStandardMaterial({ map: arrowRightTex, emissiveMap: arrowRightTex, emissive: new THREE.Color("#f59e0b"), emissiveIntensity: 2.2, roughness: 0.3 }),
    arrowLeft: new THREE.MeshStandardMaterial({ map: arrowLeftTex, emissiveMap: arrowLeftTex, emissive: new THREE.Color("#f59e0b"), emissiveIntensity: 2.2, roughness: 0.3 }),
    domeCanopy: new THREE.MeshStandardMaterial({ color: "#e5e7eb", roughness: 0.65, metalness: 0.05, side: THREE.DoubleSide }),
  };

  const zones = [];
  const p = bridge.params;
  const maxZ = bridge.totalHalfLen - 95;
  const laneW = (p.deckWidth * 0.5 - 0.107 * p.deckWidth) / p.lanesPerDirection;
  const decks = p.doubleDeck ? ["top", "bottom"] : ["top"];

  let attempts = 0;
  while (zones.length < count && attempts < count * 20) {
    attempts++;
    const deck = decks[zones.length % decks.length];
    const sideSign = rng() < 0.5 ? 1 : -1; // +1 = northbound (+Z), -1 = southbound (-Z)
    const dir = sideSign;
    // Prefer outer (2) or inner (0) lane so traffic can always merge cleanly!
    const laneIdx = rng() < 0.65 ? p.lanesPerDirection - 1 : 0;
    const mergeLaneIdx = laneIdx === 0 ? 1 : laneIdx - 1;
    const zCenter = (rng() * 2 - 1) * maxZ;
    const zoneLen = 36 + Math.floor(rng() * 3) * 10; // 36m..56m work bay

    // Ensure generous spacing from other construction zones on same deck & direction
    const overlaps = zones.some(
      (z) => z.deck === deck && z.sideSign === sideSign && Math.abs(z.zCenter - zCenter) < 135
    );
    if (overlaps) continue;

    // Never block an inter-deck transfer ramp (center boolean slot OR outer side ramp) on either side!
    if (bridge.deckRamps?.length) {
      const blocksRamp = bridge.deckRamps.some((r) => {
        if (r.sideSign !== sideSign) return false;
        if (r.kind === "center" && laneIdx === 0) {
          return zCenter > r.zEntryStart - 45 && zCenter < r.zExitEnd + 45;
        }
        if (r.kind === "side" && laneIdx === p.lanesPerDirection - 1) {
          const nearEntry = r.fromDeck === deck && Math.abs(zCenter - r.zEntryStart) < 58;
          const nearExit = r.toDeck === deck && Math.abs(zCenter - r.zExitEnd) < 58;
          return nearEntry || nearExit;
        }
        return false;
      });
      if (blocksRamp) continue;
    }

    const laneX = bridge.getLaneX(sideSign, laneIdx);
    const mergeX = bridge.getLaneX(sideSign, mergeLaneIdx);
    const mergeSign = mergeX > laneX ? 1 : -1;

    // Upstream approach edge (where oncoming cars first encounter the cone taper)
    const zUpstream = zCenter - dir * (zoneLen / 2 + 28);
    const zWorkStart = zCenter - dir * (zoneLen / 2);
    const zWorkEnd = zCenter + dir * (zoneLen / 2);

    const zoneGroup = new THREE.Group();
    const yMid = bridge.getDeckY(zCenter, deck);
    const slopeMid = bridge.getDeckSlope(zCenter);
    zoneGroup.position.set(0, 0, 0);

    // Helper to place any child cleanly on road surface matching bridge camber & slope
    const placeOnDeck = (obj, x, z, yaw = 0) => {
      const y = bridge.getDeckY(z, deck);
      const sl = bridge.getDeckSlope(z);
      obj.position.set(x, y, z);
      obj.rotation.order = "YXZ";
      obj.rotation.y = yaw;
      obj.rotation.x = -Math.atan(sl) * (Math.cos(yaw) >= 0 ? 1 : -1);
      zoneGroup.add(obj);
    };

    // 1. Diagonal Cone Taper leading from open boundary smoothly across closed lane
    const coneCount = 9;
    const outerEdgeX = laneX - mergeSign * (laneW * 0.45);
    const innerEdgeX = laneX + mergeSign * (laneW * 0.48);
    for (let i = 0; i < coneCount; i++) {
      const t = i / (coneCount - 1);
      const cx = outerEdgeX * (1 - t) + innerEdgeX * t;
      const cz = zUpstream + dir * (t * 28);
      placeOnDeck(buildCone(mats), cx, cz, 0);
    }

    // Side cones + Striped Jersey Barricades along the open-lane border of the work zone
    const sideSteps = Math.floor(zoneLen / 5.5);
    for (let i = 0; i <= sideSteps; i++) {
      const cz = zWorkStart + dir * (i * (zoneLen / sideSteps));
      if (i % 2 === 0) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.92, 3.6), mats.barrier);
        bar.castShadow = true;
        const barWrap = new THREE.Group();
        bar.position.y = 0.46;
        barWrap.add(bar);
        placeOnDeck(barWrap, innerEdgeX, cz, 0);
      } else {
        placeOnDeck(buildCone(mats), innerEdgeX, cz, 0);
      }
    }

    // 2. Flashing LED Arrow-Board Trailer right at the start of the closed work bay
    const trailer = new THREE.Group();
    const tBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.42, 2.4), mats.darkMetal);
    tBase.position.y = 0.6;
    trailer.add(tBase);
    const tPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.2, 0.18), mats.darkMetal);
    tPost.position.y = 1.65;
    trailer.add(tPost);
    // Point arrow accurately in viewer's forward travel direction
    const boardMat = (dir * mergeSign > 0) ? mats.arrowLeft : mats.arrowRight;
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.45, 0.18), boardMat);
    board.position.y = 2.85;
    trailer.add(board);
    placeOnDeck(trailer, laneX, zWorkStart + dir * 2.5, dir > 0 ? Math.PI : 0);

    // 3. Arched Weather-Dome Work Shelter Canopy covering the active road repair pit!
    const dome = buildDomeWorkCanopy(Math.min(laneW * 0.9, 3.6), 11.5, mats);
    placeOnDeck(dome, laneX, zCenter - dir * 3.0, 0);

    // 4. Parked Yellow Highway Utility Work Truck inside the work zone
    const truck = buildWorkUtilityTruck(mats);
    placeOnDeck(truck, laneX, zWorkEnd - dir * 7.5, dir > 0 ? 0 : Math.PI);

    // 5. Portable Work Floodlight Mast illuminating the work zone
    const flood = new THREE.Group();
    const fBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.75, 1.4), mats.workYellow);
    fBase.position.y = 0.4;
    flood.add(fBase);
    const fMast = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 0.12), mats.darkMetal);
    fMast.position.y = 2.6;
    flood.add(fMast);
    const fHead = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.32, 0.25), mats.floodGlow);
    fHead.position.y = 4.85;
    flood.add(fHead);
    placeOnDeck(flood, laneX - mergeSign * 0.6, zCenter + dir * 6.5, 0);

    root.add(zoneGroup);
    zones.push({
      deck,
      sideSign,
      dir,
      laneIdx,
      mergeLaneIdx,
      laneX,
      mergeX,
      zCenter,
      zUpstream,
      zWorkStart,
      zWorkEnd,
      yMid,
      slopeMid,
    });
  }

  function update(elapsed) {
    const pulse = 0.5 + 0.5 * Math.sin(elapsed * 7.5);
    mats.amberGlow.emissiveIntensity = 1.6 + pulse * 5.2;
    mats.arrowLeft.emissiveIntensity = 1.1 + (Math.floor(elapsed * 2.6) % 2 ? 2.4 : 0.35);
    mats.arrowRight.emissiveIntensity = 1.1 + (Math.floor(elapsed * 2.6) % 2 ? 2.4 : 0.35);
  }

  function dispose() {
    root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    stripeTex.dispose();
    arrowRightTex.dispose();
    arrowLeftTex.dispose();
    Object.values(mats).forEach((m) => m.dispose());
  }

  function attachWindSway(windSway) {
    if (!windSway) return;
    Object.values(mats).forEach((m) => windSway.attachToMaterial(m));
  }

  return { root, zones, update, attachWindSway, dispose };
}
