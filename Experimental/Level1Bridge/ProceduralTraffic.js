import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL HIGHWAY TRAFFIC SIMULATION & PLAYER WEAVE RACER
  - 4 Procedural Vehicle Archetypes: Sports Sedan, SUV, Box Delivery Truck, City Transit Bus + Player GT Racer
  - Bidirectional 6-lane traffic across Top Deck & Bottom Deck (when Double Deck is enabled)
  - Autonomous car-following + smooth lane-merge avoidance around randomly generated construction zones!
==========================================================================================================================================*/

const CAR_PAINTS = [
  "#d8dde6", // Pearl Silver
  "#1e2430", // Midnight Slate
  "#b91c1c", // Crimson Red
  "#1d4ed8", // Cobalt Blue
  "#374151", // Gunmetal
  "#f3f4f6", // Alpine White
  "#0f766e", // Deep Teal
  "#d97706", // Metallic Amber
  "#4338ca", // Indigo
  "#3f6212", // Moss Metallic
];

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

function addWheels(group, wheelPositions, radius, width, mats) {
  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 12);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, width + 0.03, 10);
  rimGeo.rotateZ(Math.PI / 2);
  for (const [x, z] of wheelPositions) {
    const tire = new THREE.Mesh(tireGeo, mats.tire);
    tire.position.set(x, radius, z);
    group.add(tire);
    const rim = new THREE.Mesh(rimGeo, mats.alloy);
    rim.position.set(x, radius, z);
    group.add(rim);
  }
}

function createVehicleMesh(type, paintMat, mats) {
  const g = new THREE.Group();

  if (type === "sedan" || type === "player") {
    const isPlayer = type === "player";
    const len = isPlayer ? 4.75 : 4.55;
    const wid = isPlayer ? 2.02 : 1.88;

    // Lower sculpted body
    const body = new THREE.Mesh(new THREE.BoxGeometry(wid, isPlayer ? 0.58 : 0.66, len), paintMat);
    body.position.set(0, isPlayer ? 0.62 : 0.68, 0);
    body.castShadow = true;
    g.add(body);

    // Tapered cabin greenhouse
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.84, isPlayer ? 0.48 : 0.56, len * 0.5), paintMat);
    cabin.position.set(0, isPlayer ? 1.12 : 1.24, -0.2);
    cabin.castShadow = true;
    g.add(cabin);

    // Tinted panoramic glass wrap
    const glass = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.86, isPlayer ? 0.36 : 0.42, len * 0.44), mats.glass);
    glass.position.set(0, isPlayer ? 1.13 : 1.25, -0.18);
    g.add(glass);

    // Headlights (+Z is forward) & Taillights (-Z is rear)
    const hl = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.82, 0.16, 0.08), mats.headlight);
    hl.position.set(0, 0.72, len / 2 + 0.02);
    g.add(hl);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.86, 0.16, 0.08), isPlayer ? mats.playerTail : mats.taillight);
    tl.position.set(0, 0.76, -len / 2 - 0.02);
    g.add(tl);

    if (isPlayer) {
      // Carbon rear aero wing & splitter for Player GT Racer
      const wing = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.96, 0.09, 0.42), mats.carbon);
      wing.position.set(0, 1.18, -len / 2 + 0.28);
      g.add(wing);
      for (const sx of [-0.62, 0.62]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.24), mats.carbon);
        strut.position.set(sx, 1.0, -len / 2 + 0.28);
        g.add(strut);
      }
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(wid + 0.06, 0.12, 0.48), mats.carbon);
      splitter.position.set(0, 0.28, len / 2 - 0.1);
      g.add(splitter);
    }

    addWheels(g, [[-wid * 0.48, 1.38], [wid * 0.48, 1.38], [-wid * 0.48, -1.38], [wid * 0.48, -1.38]], 0.36, 0.26, mats);
    return { mesh: g, length: len };
  }

  if (type === "suv") {
    const len = 4.95;
    const wid = 2.04;
    const body = new THREE.Mesh(new THREE.BoxGeometry(wid, 0.78, len), paintMat);
    body.position.set(0, 0.82, 0);
    body.castShadow = true;
    g.add(body);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.9, 0.68, len * 0.64), paintMat);
    cabin.position.set(0, 1.5, -0.32);
    cabin.castShadow = true;
    g.add(cabin);

    const glass = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.92, 0.48, len * 0.58), mats.glass);
    glass.position.set(0, 1.52, -0.3);
    g.add(glass);

    // Roof rails
    for (const rx of [-0.72, 0.72]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 2.2), mats.alloy);
      rail.position.set(rx, 1.88, -0.35);
      g.add(rail);
    }

    const hl = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.82, 0.19, 0.08), mats.headlight);
    hl.position.set(0, 0.88, len / 2 + 0.02);
    g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.84, 0.2, 0.08), mats.taillight);
    tl.position.set(0, 0.92, -len / 2 - 0.02);
    g.add(tl);

    addWheels(g, [[-wid * 0.48, 1.52], [wid * 0.48, 1.52], [-wid * 0.48, -1.52], [wid * 0.48, -1.52]], 0.42, 0.28, mats);
    return { mesh: g, length: len };
  }

  if (type === "truck") {
    const len = 8.2;
    const wid = 2.46;
    // Cab
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.26, 2.1, 2.2), paintMat);
    cab.position.set(0, 1.58, len / 2 - 1.2);
    cab.castShadow = true;
    g.add(cab);
    const wind = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 1.9), mats.glass);
    wind.position.set(0, 1.92, len / 2 - 1.04);
    g.add(wind);

    // Cargo Box
    const box = new THREE.Mesh(new THREE.BoxGeometry(wid, 2.75, 5.7), mats.cargoWhite);
    box.position.set(0, 2.15, -1.15);
    box.castShadow = true;
    g.add(box);

    // Chassis rails
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.45, len - 0.5), mats.carbon);
    frame.position.set(0, 0.62, 0);
    g.add(frame);

    const hl = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 0.08), mats.headlight);
    hl.position.set(0, 0.92, len / 2 - 0.08);
    g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.24, 0.08), mats.taillight);
    tl.position.set(0, 0.88, -len / 2 + 0.1);
    g.add(tl);

    addWheels(g, [[-1.12, 2.7], [1.12, 2.7], [-1.14, -2.1], [1.14, -2.1], [-1.14, -3.15], [1.14, -3.15]], 0.48, 0.32, mats);
    return { mesh: g, length: len };
  }

  // City Transit Coach / Bus
  const len = 11.4;
  const wid = 2.55;
  const body = new THREE.Mesh(new THREE.BoxGeometry(wid, 2.55, len), paintMat);
  body.position.set(0, 1.82, 0);
  body.castShadow = true;
  g.add(body);

  // Continuous tinted side & front passenger window band
  const windows = new THREE.Mesh(new THREE.BoxGeometry(wid + 0.04, 1.05, len - 0.55), mats.glass);
  windows.position.set(0, 2.18, 0.08);
  g.add(windows);

  // Roof HVAC unit
  const hvac = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.34, 3.6), mats.cargoWhite);
  hvac.position.set(0, 3.22, -0.4);
  g.add(hvac);

  const hl = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.24, 0.08), mats.headlight);
  hl.position.set(0, 0.95, len / 2 + 0.02);
  g.add(hl);
  const tl = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.28, 0.08), mats.taillight);
  tl.position.set(0, 1.05, -len / 2 - 0.02);
  g.add(tl);

  addWheels(g, [[-1.2, 3.55], [1.2, 3.55], [-1.2, -3.2], [1.2, -3.2]], 0.5, 0.34, mats);
  return { mesh: g, length: len };
}

export function createTrafficSimulation(bridge, constructionZones = [], { vehicleCount = 68, seed = 9182 } = {}) {
  const rng = mulberry32(seed);
  const root = new THREE.Group();
  root.name = "ProceduralBridgeTraffic";

  const mats = {
    glass: new THREE.MeshStandardMaterial({ color: "#151d28", roughness: 0.1, metalness: 0.85 }),
    tire: new THREE.MeshStandardMaterial({ color: "#15171a", roughness: 0.92 }),
    alloy: new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.28, metalness: 0.88 }),
    carbon: new THREE.MeshStandardMaterial({ color: "#1c1f24", roughness: 0.45, metalness: 0.55 }),
    cargoWhite: new THREE.MeshStandardMaterial({ color: "#e5e7eb", roughness: 0.62, metalness: 0.14 }),
    headlight: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: new THREE.Color("#f0f7ff"), emissiveIntensity: 3.2 }),
    taillight: new THREE.MeshStandardMaterial({ color: "#dc2626", emissive: new THREE.Color("#ef4444"), emissiveIntensity: 2.6 }),
    playerTail: new THREE.MeshStandardMaterial({ color: "#ff2a2a", emissive: new THREE.Color("#ff1f3d"), emissiveIntensity: 4.6 }),
    playerPaint: new THREE.MeshStandardMaterial({ color: "#e11d48", roughness: 0.22, metalness: 0.65 }),
    busPaint: new THREE.MeshStandardMaterial({ color: "#1e40af", roughness: 0.38, metalness: 0.35 }),
  };

  const paintMats = CAR_PAINTS.map(
    (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.28, metalness: 0.58 })
  );

  const p = bridge.params;
  const halfLen = bridge.totalHalfLen - 10;
  const decks = p.doubleDeck ? ["top", "bottom"] : ["top"];
  const vehicles = [];

  // Spawn evenly distributed multi-lane traffic across both decks & directions
  for (let i = 0; i < vehicleCount; i++) {
    const deck = decks[i % decks.length];
    const sideSign = rng() < 0.5 ? 1 : -1; // +1 = northbound (+Z), -1 = southbound (-Z)
    const dir = sideSign;
    const laneIdx = Math.floor(rng() * p.lanesPerDirection);

    // Outer lane gets more trucks & buses; inner lane gets faster sedans/coupes
    const roll = rng();
    let type = "sedan";
    if (laneIdx === p.lanesPerDirection - 1 && roll > 0.52) {
      type = roll > 0.8 ? "bus" : "truck";
    } else if (roll > 0.66) {
      type = "suv";
    }

    const paintMat = type === "bus" ? mats.busPaint : paintMats[Math.floor(rng() * paintMats.length)];
    const { mesh, length } = createVehicleMesh(type, paintMat, mats);

    const z = (rng() * 2 - 1) * halfLen;
    const x = bridge.getLaneX(sideSign, laneIdx);
    const baseSpeed =
      type === "bus" || type === "truck"
        ? 16 + rng() * 5
        : laneIdx === 0
          ? 27 + rng() * 8
          : 21 + rng() * 6;

    mesh.position.set(x, bridge.getDeckY(z, deck), z);
    root.add(mesh);

    const aeroByType = {
      bus: { windSail: 1.58, grip: 1.75, bodyRollGain: 0.048, recoverRate: 1.65 },
      truck: { windSail: 1.42, grip: 1.95, bodyRollGain: 0.042, recoverRate: 1.85 },
      suv: { windSail: 0.96, grip: 2.45, bodyRollGain: 0.032, recoverRate: 2.55 },
      sedan: { windSail: 0.68, grip: 3.0, bodyRollGain: 0.022, recoverRate: 3.2 },
    };
    const aero = aeroByType[type] || aeroByType.sedan;

    vehicles.push({
      mesh,
      type,
      length,
      deck,
      sideSign,
      dir,
      baseLane: laneIdx,
      currentLane: laneIdx,
      x,
      z,
      speed: baseSpeed,
      targetSpeed: baseSpeed,
      yaw: 0,
      windSlipVx: 0,
      bodyRoll: 0,
      windPhase: rng() * Math.PI * 2,
      falling: false,
      fallY: 0,
      fallVy: 0,
      fallPitch: 0,
      fallRoll: 0,
      ...aero,
    });
  }

  // ── Player GT Racer Car (for Interactive Drive & Weave Mode on Top or Bottom Deck!) ──
  const playerBuilt = createVehicleMesh("player", mats.playerPaint, mats);
  const playerMesh = playerBuilt.mesh;
  playerMesh.visible = false;
  root.add(playerMesh);

  const player = {
    active: false,
    deck: "top",
    sideSign: 1,
    x: bridge.getLaneX(1, 1),
    z: -bridge.totalHalfLen + 70,
    y: bridge.getDeckY(-bridge.totalHalfLen + 70, "top"),
    worldPos: new THREE.Vector3(bridge.getLaneX(1, 1), bridge.getDeckY(-bridge.totalHalfLen + 70, "top"), -bridge.totalHalfLen + 70),
    worldRoll: 0,
    vx: 0,
    windDriftVx: 0,
    bodyRoll: 0,
    falling: false,
    fallVy: 0,
    fallTimer: 0,
    speed: 38,
    minSpeed: 10,
    maxSpeed: 68,
    steerInput: 0,
    throttleInput: 0,
    activeRamp: null,
    nearbyRamp: null,
    inCrossover: false,
    oncoming: false,
    mesh: playerMesh,
  };

  function setPlayerDeck(deck) {
    if (deck === "bottom" && !bridge.params.doubleDeck) deck = "top";
    player.deck = deck;
    player.activeRamp = null;
    const maxMainX = bridge.params.deckWidth * 0.5 - 1.95;
    if (Math.abs(player.x) > maxMainX) {
      player.x = bridge.getLaneX(player.x >= 0 ? 1 : -1, bridge.params.lanesPerDirection - 1);
    }
  }

  function update(dt, windSway = null, roadBlockers = [], failureSystem = null) {
    const limitZ = bridge.totalHalfLen - 8;
    const halfW = bridge.params.deckWidth * 0.5;
    const ramps = bridge.deckRamps || [];
    const medianOpens = bridge.medianOpenZones || [];
    const slot = bridge.centerSlot || { innerEdge: 1.3, outerEdge: 6.4 };

    // Helper: apply exact bridge wind-sway transform + realistic tilt to any vehicle mesh
    function placeOnSwayingDeck(mesh, localX, localY, z, forwardSign, localYaw, localSlope, bodyRoll) {
      if (windSway) {
        const res = windSway.transformPoint(localX, localY, z);
        const sw = res.sway;
        mesh.position.set(res.x, res.y, res.z);
        mesh.rotation.order = "YXZ";
        mesh.rotation.y = (forwardSign > 0 ? 0 : Math.PI) + localYaw + Math.atan(sw.dDxDz) * forwardSign;
        mesh.rotation.x = -Math.atan(localSlope + sw.dDyDz) * forwardSign;
        mesh.rotation.z = (sw.roll + bodyRoll) * forwardSign;
        return res;
      }
      mesh.position.set(localX, localY, z);
      mesh.rotation.order = "YXZ";
      mesh.rotation.y = (forwardSign > 0 ? 0 : Math.PI) + localYaw;
      mesh.rotation.x = -Math.atan(localSlope) * forwardSign;
      mesh.rotation.z = bodyRoll * forwardSign;
      return { x: localX, y: localY, z, sway: null };
    }

    // 1. Update Autonomous Traffic Vehicles (car-following + roadwork + boolean slot avoidance + natural ramps + REAL WIND SWAY + FAILURE PHYSICS!)
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];

      // Handle airborne cars plunging off a Split Bridge chasm into the ocean/seabed below!
      if (v.falling) {
        v.fallVy -= 22.0 * dt;
        v.fallY += v.fallVy * dt;
        v.z += v.dir * v.speed * 0.72 * dt;
        v.x += v.windSlipVx * dt;
        v.fallPitch += 1.8 * dt;
        v.fallRoll += (i % 2 === 0 ? 1.4 : -1.4) * dt;
        v.mesh.position.set(v.x, v.fallY, v.z);
        v.mesh.rotation.set(v.fallPitch, v.dir > 0 ? 0 : Math.PI, v.fallRoll);
        if (v.fallY < -14) {
          v.falling = false;
          v.z = v.dir > 0 ? -limitZ + 12 : limitZ - 12;
          v.x = bridge.getLaneX(v.sideSign, v.baseLane);
          v.windSlipVx = 0;
          v.speed = v.targetSpeed * 0.8;
        }
        continue;
      }

      let desiredLane = v.baseLane;
      let speedCap = v.targetSpeed;

      // Occasional northbound (+Z) cars take matching Center Underground Ramps OR Outer Side Ramps organically!
      if (!v.activeRamp && v.dir === 1) {
        for (const r of ramps) {
          if (r.sideSign !== v.sideSign || r.fromDeck !== v.deck) continue;
          const wantsCenter = r.kind === "center" && v.baseLane === 0 && i % 2 === 0;
          const wantsSide = r.kind === "side" && v.baseLane === bridge.params.lanesPerDirection - 1 && i % 3 === 0;
          if ((wantsCenter || wantsSide) && v.z >= r.zEntryStart - 2 && v.z <= r.zSlopeStart - 2) {
            v.activeRamp = r;
            break;
          }
        }
      }

      if (v.activeRamp) {
        const r = v.activeRamp;
        const exitLane = r.kind === "center" ? 0 : v.baseLane;
        const targetX = v.z < r.zSlopeEnd ? r.centerX : bridge.getLaneX(v.sideSign, exitLane);
        const dx = targetX - v.x;
        const latSpeed = Math.max(-5.5, Math.min(5.5, dx * 2.8));
        v.x += latSpeed * dt;
        const rampSpeed = Math.min(v.targetSpeed, 24);
        v.speed += (rampSpeed - v.speed) * Math.min(1, dt * 4);
        v.z += v.speed * dt;

        const y = r.getY(v.z);
        const slope = r.getSlope(v.z);
        const yaw = Math.atan2(latSpeed, Math.max(8, v.speed));
        placeOnSwayingDeck(v.mesh, v.x, y, v.z, 1, yaw, slope, -latSpeed * 0.01);

        if (v.z >= r.zExitEnd) {
          v.deck = r.toDeck;
          v.activeRamp = null;
        }
        continue;
      }

      // Inner-lane Top-Deck vehicles that are NOT taking a center ramp smoothly merge to lane 1 around open boolean ramp wells!
      if (v.deck === "top" && v.baseLane === 0) {
        for (const r of ramps) {
          if (r.kind !== "center" || r.sideSign !== v.sideSign) continue;
          const ahead = (r.zEntryStart - v.z) * v.dir;
          const behind = (v.z - r.zExitEnd) * v.dir;
          const insideZ = v.z >= r.zEntryStart - 60 && v.z <= r.zExitEnd + 60;
          if (insideZ || (ahead < 65 && behind < 25)) {
            desiredLane = 1;
            break;
          }
        }
      }

      // Check upcoming construction zones in this vehicle's lane
      for (const zone of constructionZones) {
        if (zone.deck !== v.deck || zone.sideSign !== v.sideSign) continue;
        if (zone.laneIdx !== desiredLane) continue;
        const distToUpstream = (zone.zUpstream - v.z) * v.dir;
        const distPastEnd = (v.z - zone.zWorkEnd) * v.dir;
        if (distToUpstream < 95 && distPastEnd < 18) {
          desiredLane = zone.mergeLaneIdx;
          if (distToUpstream < 65 && distPastEnd < 5) {
            speedCap = Math.min(speedCap, 19);
          }
        }
      }

      // Check upcoming Bridge Failure / Collapse Chasm ahead -> approaching traffic SLAMS ON BRAKES instead of driving into the disaster!
      let panicBrake = false;
      const failCur = failureSystem ? failureSystem.sampleRoadAt(v.z, v.x, v.deck) : null;
      if (failCur && failCur.hazardZ !== null) {
        const distToHazard = (failCur.hazardZ - v.z) * v.dir;
        if (failCur.collapsed) {
          // Already caught on the violently tilting/collapsing span! Cut engine throttle & let gravity slide/tumble the car!
          panicBrake = true;
          speedCap = 0;
        } else if (distToHazard > 20 && distToHazard < 220) {
          // Approaching a failed/collapsed bridge ahead -> brake hard to a realistic panic stop!
          panicBrake = true;
          speedCap = distToHazard < 95 ? 0 : Math.min(speedCap, (distToHazard - 85) * 0.22);
        }
      }

      // Check spilled Cargo Ship shipping containers blocking Top Deck lanes!
      let blockedAhead = false;
      for (let bIdx = 0; bIdx < roadBlockers.length; bIdx++) {
        const blk = roadBlockers[bIdx];
        if (blk.deck !== v.deck) continue;
        const distAhead = (blk.z - v.z) * v.dir;
        if (distAhead > -6 && distAhead < 85) {
          const laneX = bridge.getLaneX(v.sideSign, desiredLane);
          if (laneX >= blk.minX - 1.3 && laneX <= blk.maxX + 1.3) {
            // Try switching to an unblocked adjacent lane first
            const altLane = desiredLane === 0 ? 2 : 0;
            const altX = bridge.getLaneX(v.sideSign, altLane);
            const altClear = !roadBlockers.some(
              (o) => o.deck === v.deck && Math.abs(o.z - blk.z) < 28 && altX >= o.minX - 1.2 && altX <= o.maxX + 1.2
            );
            if (altClear) {
              desiredLane = altLane;
              speedCap = Math.min(speedCap, 14);
            } else if (distAhead < 48) {
              // Roadway genuinely jammed by crashed containers — slam on brakes & queue!
              blockedAhead = true;
              speedCap = distAhead < 14 ? 0.0 : Math.min(speedCap, (distAhead - 10) * 0.45);
            }
          }
        }
      }

      // Car-following headway check
      const targetX = bridge.getLaneX(v.sideSign, desiredLane);
      for (let j = 0; j < vehicles.length; j++) {
        if (i === j) continue;
        const other = vehicles[j];
        if (other.activeRamp || other.deck !== v.deck || other.sideSign !== v.sideSign) continue;
        if (Math.abs(other.x - targetX) > 2.35 && Math.abs(other.x - v.x) > 2.35) continue;
        const gap = (other.z - v.z) * v.dir - (other.length + v.length) * 0.5;
        if (gap > 0 && gap < 34) {
          const safeFactor = Math.max(0.15, (gap - 5) / 29);
          speedCap = Math.min(speedCap, other.speed * 0.96 + (1 - safeFactor) * -4);
          if (gap < 7) speedCap = Math.min(speedCap, Math.max(4, other.speed * 0.7));
        }
      }

      // ── Realistic Aeroelastic Wind & Deck-Bank Lateral Vehicle Physics ──
      let windPushAccel = 0;
      let targetBodyRoll = 0;
      if (windSway) {
        const sw = windSway.sampleAt(v.z);
        // Bottom deck is partially sheltered from direct crosswind by the steel trusses,
        // while still feeling 100% of the banking deck gravity slope & lateral pendulum inertia!
        const shelter = v.deck === "bottom" ? 0.45 : 1.0;
        const gravSlopeAccel = -9.81 * Math.sin(sw.roll);
        const inertAccel = -sw.latAccel * 0.95;
        const gustJitter = 1.0 + 0.28 * Math.sin(v.z * 0.045 + v.windPhase);
        const aeroCrossAccel = sw.windCrossAccel * shelter * v.windSail * gustJitter;

        const netLatForce = gravSlopeAccel + inertAccel + aeroCrossAccel;
        // Tires hold steady below static friction threshold; stronger gusts & deck tilts cause real lateral drift!
        const excess = Math.max(0, Math.abs(netLatForce) - v.grip * 0.36);
        windPushAccel = Math.sign(netLatForce) * excess * 0.92;
        // Suspension spring body roll leans visibly under crosswind + deck roll
        targetBodyRoll = THREE.MathUtils.clamp(-netLatForce * v.bodyRollGain, -0.22, 0.22);

        // Drivers cautiously ease off throttle slightly during severe hurricane gusts
        if (sw.intensity > 0.65) {
          speedCap *= 1.0 - (sw.intensity - 0.65) * 0.48;
        }
      }

      const accel = speedCap < v.speed ? (panicBrake ? 24 : 16) : 6.5;
      v.speed += Math.sign(speedCap - v.speed) * Math.min(Math.abs(speedCap - v.speed), accel * dt);
      v.speed = Math.max(blockedAhead || panicBrake ? 0 : 3, v.speed);

      // Integrate lateral wind slip + human driver counter-steer correction back to desired lane!
      v.windSlipVx += windPushAccel * dt;
      v.windSlipVx *= Math.exp(-v.recoverRate * dt);
      v.windSlipVx = THREE.MathUtils.clamp(v.windSlipVx, -5.8, 5.8);

      const dx = targetX - v.x;
      const steerCorr = THREE.MathUtils.clamp(dx * (v.recoverRate * 0.85), -4.6, 4.6);
      const totalLatVx = steerCorr + v.windSlipVx;
      v.x += totalLatVx * dt;

      // Keep vehicles physically inside their carriageway median & outer steel guardrails
      const carMinX = v.sideSign === 1 ? 1.55 : -(halfW - 1.75);
      const carMaxX = v.sideSign === 1 ? (halfW - 1.75) : -1.55;
      if (v.x < carMinX) {
        v.x = carMinX;
        v.windSlipVx = Math.max(0, v.windSlipVx * -0.25);
      } else if (v.x > carMaxX) {
        v.x = carMaxX;
        v.windSlipVx = Math.min(0, v.windSlipVx * -0.25);
      }

      // Smooth spring body roll + slight slip-angle fishtail yaw when drifting in heavy crosswind
      v.bodyRoll += (targetBodyRoll - v.bodyRoll) * Math.min(1, dt * 7.5);
      const targetYaw = Math.atan2(totalLatVx * 1.15, Math.max(8, v.speed)) * (v.dir > 0 ? 1 : -1);
      v.yaw += (targetYaw - v.yaw) * Math.min(1, dt * 8);

      v.z += v.dir * v.speed * dt;
      if (v.z > limitZ) {
        v.z = -limitZ;
        v.x = bridge.getLaneX(v.sideSign, v.baseLane);
        v.windSlipVx = 0;
      } else if (v.z < -limitZ) {
        v.z = limitZ;
        v.x = bridge.getLaneX(v.sideSign, v.baseLane);
        v.windSlipVx = 0;
      }

      const failInfo = failureSystem ? failureSystem.sampleRoadAt(v.z, v.x, v.deck) : null;
      if (failInfo?.inGap) {
        v.falling = true;
        v.fallY = v.mesh.position.y;
        v.fallVy = -3.0;
        v.fallPitch = 0.25 * v.dir;
        v.fallRoll = v.bodyRoll + (failInfo.roll || 0);
        continue;
      }

      // On steeply tilted cable-snapped deck, real gravity slides cars sideways — and if roll > 22°, cars tumble OVER the broken guardrail!
      if (failInfo && Math.abs(failInfo.roll) > 0.08) {
        const gravSlide = -14.5 * Math.sin(failInfo.roll);
        v.windSlipVx += gravSlide * dt;
        v.x += gravSlide * 0.45 * dt;
        if (Math.abs(failInfo.roll) > 0.36 && (Math.abs(v.x) > halfW - 3.2 || Math.abs(v.x) < 2.2)) {
          v.falling = true;
          v.fallY = failInfo.y;
          v.fallVy = -2.0;
          v.windSlipVx = Math.sign(gravSlide) * 7.5;
          v.fallPitch = 0.3;
          v.fallRoll = failInfo.roll;
          continue;
        }
      }

      const y = failInfo ? failInfo.y : bridge.getDeckY(v.z, v.deck);
      const slope = failInfo ? failInfo.pitchSlope : bridge.getDeckSlope(v.z);
      const extraRoll = failInfo ? failInfo.roll : 0;
      placeOnSwayingDeck(v.mesh, v.x, y, v.z, v.dir, v.yaw, slope, v.bodyRoll + extraRoll);
    }

    // 2. Update Player GT Racer (Full Support: Split Median Crossover + Center/Side Ramps + Bridge Failure Plunge!)
    if (player.active) {
      playerMesh.visible = true;
      if (player.falling) {
        player.fallTimer += dt;
        player.fallVy -= 21.0 * dt;
        player.y += player.fallVy * dt;
        player.z += player.speed * 0.82 * dt;
        player.worldPos.set(player.x, player.y, player.z);
        playerMesh.position.set(player.x, player.y, player.z);
        playerMesh.rotation.x += 0.9 * dt;
        playerMesh.rotation.z += 0.65 * dt;
        if (player.fallTimer > 2.3 || player.y < -12) {
          player.falling = false;
          player.fallTimer = 0;
          player.z = -limitZ + 32;
          player.x = bridge.getLaneX(1, 1);
          player.y = bridge.getDeckY(player.z, player.deck);
          player.speed = 36;
          player.vx = 0;
          player.windDriftVx = 0;
        }
        return;
      }

      const accel = player.throttleInput > 0 ? 22 : player.throttleInput < 0 ? 34 : 5;
      const desiredSpeed =
        player.throttleInput > 0
          ? player.maxSpeed
          : player.throttleInput < 0
            ? player.minSpeed
            : 38;
      player.speed += Math.sign(desiredSpeed - player.speed) * Math.min(Math.abs(desiredSpeed - player.speed), accel * dt);

      player.z += player.speed * dt;
      if (player.z > limitZ - 12) {
        player.z = -limitZ + 20;
        player.activeRamp = null;
        player.x = Math.max(-(halfW - 2.0), Math.min(halfW - 2.0, player.x));
      }

      const curSide = player.x >= 0 ? 1 : -1;
      player.sideSign = curSide;
      player.oncoming = player.x < -0.5;
      player.inCrossover = medianOpens.some((m) => player.z >= m.zStart - 1 && player.z <= m.zEnd + 1);

      // Determine legal lateral [minX, maxX] bounds (respecting median barrier unless in Split Crossover Gap!)
      let minX = player.inCrossover ? -(halfW - 1.95) : (curSide === 1 ? 1.55 : -(halfW - 1.95));
      let maxX = player.inCrossover ? (halfW - 1.95) : (curSide === 1 ? (halfW - 1.95) : -1.55);

      // Check if entering ANY ramp (Center Boolean Underground Slot OR Outer Side Cantilevered Ramp!)
      let openSideEntry = null;
      if (!player.activeRamp) {
        for (const r of ramps) {
          if (r.fromDeck !== player.deck) continue;
          if (r.kind === "center") {
            if (player.z >= r.zEntryStart && player.z <= r.zSlopeStart + 4 && player.x >= r.minX - 0.5 && player.x <= r.maxX + 0.5) {
              player.activeRamp = r;
              break;
            }
          } else if (r.kind === "side" && r.sideSign === curSide) {
            if (player.z >= r.zEntryStart - 2 && player.z <= r.zSlopeStart + 2) {
              openSideEntry = r;
              if (r.sideSign === 1) maxX = Math.max(maxX, r.maxX);
              else minX = Math.min(minX, r.minX);
              if (Math.abs(player.x) > halfW + 0.65 && player.z >= r.zSlopeStart - 1.5) {
                player.activeRamp = r;
              }
              break;
            }
          }
        }
      }

      // On Top Deck, if passing an open boolean center well whose direction is BOTTOM->TOP (opposite), guide car cleanly around the parapet curb!
      if (!player.activeRamp && player.deck === "top") {
        for (const r of ramps) {
          if (r.kind !== "center" || r.fromDeck === "top" || r.sideSign !== curSide) continue;
          if (player.z >= r.zEntryStart + 3 && player.z <= r.zExitEnd - 4) {
            if (r.sideSign === 1) minX = Math.max(minX, slot.outerEdge + 1.1);
            else maxX = Math.min(maxX, -(slot.outerEdge + 1.1));
          }
        }
      }

      let py = bridge.getDeckY(player.z, player.deck);
      let pSlope = bridge.getDeckSlope(player.z);

      if (player.activeRamp) {
        const r = player.activeRamp;
        if (player.z < r.zSlopeEnd) {
          minX = r.minX;
          maxX = r.maxX;
          py = r.getY(player.z);
          pSlope = r.getSlope(player.z);
        } else if (player.z <= r.zExitEnd + 2) {
          player.deck = r.toDeck;
          if (r.kind === "side") {
            if (r.sideSign === 1) { minX = 1.55; maxX = r.maxX; }
            else { minX = r.minX; maxX = -1.55; }
            if (player.z > r.zExitEnd - 8 && Math.abs(player.x) > halfW - 1.95 && player.steerInput === 0) {
              const targetMerge = r.sideSign * (halfW - 2.4);
              player.x += (targetMerge - player.x) * Math.min(1, dt * 6);
            }
          } else {
            minX = r.sideSign === 1 ? 1.55 : -(halfW - 1.95);
            maxX = r.sideSign === 1 ? (halfW - 1.95) : -1.55;
          }
          py = bridge.getDeckY(player.z, player.deck);
          pSlope = bridge.getDeckSlope(player.z);
        } else {
          player.deck = r.toDeck;
          player.activeRamp = null;
          player.x = Math.max(-(halfW - 2.0), Math.min(halfW - 2.0, player.x));
          py = bridge.getDeckY(player.z, player.deck);
          pSlope = bridge.getDeckSlope(player.z);
        }
      }

      // Player GT Racer feels genuine deck-bank gravity, bridge lateral inertia, and crosswind pull!
      let playerWindAccel = 0;
      let playerTargetBodyRoll = -player.vx * 0.012;
      if (windSway) {
        const sw = windSway.sampleAt(player.z);
        const shelter = player.deck === "bottom" ? 0.45 : 1.0;
        const netLat = -9.81 * Math.sin(sw.roll) - sw.latAccel * 0.85 + sw.windCrossAccel * shelter * 0.62;
        const excess = Math.max(0, Math.abs(netLat) - 1.15);
        playerWindAccel = Math.sign(netLat) * excess * 0.85;
        playerTargetBodyRoll += THREE.MathUtils.clamp(-netLat * 0.016, -0.11, 0.11);
      }

      player.windDriftVx += playerWindAccel * dt;
      player.windDriftVx *= Math.exp(-3.4 * dt);
      player.windDriftVx = THREE.MathUtils.clamp(player.windDriftVx, -6.5, 6.5);

      const targetVx = -player.steerInput * 14.2;
      player.vx += (targetVx - player.vx) * Math.min(1, dt * 11);
      const combinedVx = player.vx + player.windDriftVx;
      player.x = Math.max(minX, Math.min(maxX, player.x + combinedVx * dt));
      if (player.x <= minX + 0.02 || player.x >= maxX - 0.02) {
        player.vx *= 0.25;
        player.windDriftVx *= 0.2;
      }

      // Physical collision deflection if Player GT Racer clips a spilled 40ft cargo container on Top Deck!
      if (!player.activeRamp && player.deck === "top" && roadBlockers.length) {
        for (let bIdx = 0; bIdx < roadBlockers.length; bIdx++) {
          const blk = roadBlockers[bIdx];
          if (player.z >= blk.zStart - 2.4 && player.z <= blk.zEnd + 2.4 && player.x >= blk.minX - 1.0 && player.x <= blk.maxX + 1.0) {
            // Deflect sideways & scrub speed cleanly like grazing a steel container!
            const pushSign = player.x >= blk.x ? 1 : -1;
            player.x = pushSign > 0 ? blk.maxX + 1.15 : blk.minX - 1.15;
            player.vx = pushSign * 6.5;
            player.speed = Math.max(player.minSpeed, player.speed * 0.55);
          }
        }
      }

      if (!player.activeRamp && openSideEntry && Math.abs(player.x) > halfW + 0.2) {
        py = openSideEntry.getY(player.z);
        pSlope = openSideEntry.getSlope(player.z);
      }

      // Find nearest upcoming ramp (Center OR Side) on current deck & side for HUD cue!
      player.nearbyRamp = null;
      if (!player.activeRamp) {
        let bestDist = 175;
        for (const r of ramps) {
          if (r.fromDeck !== player.deck || r.sideSign !== curSide) continue;
          const d = r.zEntryStart - player.z;
          if (d > -14 && d < bestDist) {
            bestDist = d;
            player.nearbyRamp = { ramp: r, dist: Math.max(0, Math.round(d)) };
          }
        }
      }

      const pFail = !player.activeRamp && failureSystem ? failureSystem.sampleRoadAt(player.z, player.x, player.deck) : null;
      if (pFail?.inGap) {
        player.falling = true;
        player.fallVy = 2.0; // slight ramp jump kick off the split bridge lip!
        player.fallTimer = 0;
        return;
      }
      if (pFail) {
        py = pFail.y;
        pSlope = pFail.pitchSlope;
        if (Math.abs(pFail.roll) > 0.08) {
          player.windDriftVx += -9.81 * Math.sin(pFail.roll) * 0.72 * dt;
        }
      }

      player.y = py;
      player.bodyRoll += (playerTargetBodyRoll - player.bodyRoll) * Math.min(1, dt * 9);
      const steerYaw = Math.atan2(combinedVx, Math.max(12, player.speed)) * 0.85;
      const failRoll = pFail ? pFail.roll : 0;
      const placed = placeOnSwayingDeck(playerMesh, player.x, py, player.z, 1, steerYaw, pSlope, player.bodyRoll + failRoll);
      player.worldPos.set(placed.x, placed.y, placed.z);
      player.worldRoll = (placed.sway ? placed.sway.roll : 0) + failRoll;
    } else {
      playerMesh.visible = false;
      player.nearbyRamp = null;
      player.inCrossover = false;
    }
  }

  function dispose() {
    root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    Object.values(mats).forEach((m) => m.dispose());
    paintMats.forEach((m) => m.dispose());
  }

  return {
    root,
    vehicles,
    player,
    setPlayerDeck,
    update,
    dispose,
  };
}
