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
    vx: 0,
    speed: 38,
    minSpeed: 10,
    maxSpeed: 68,
    steerInput: 0,
    throttleInput: 0,
    activeRamp: null,
    nearbyRamp: null,
    mesh: playerMesh,
  };

  function setPlayerDeck(deck) {
    if (deck === "bottom" && !bridge.params.doubleDeck) deck = "top";
    player.deck = deck;
    player.activeRamp = null;
    const maxMainX = bridge.params.deckWidth * 0.5 - 1.95;
    if (player.x > maxMainX) player.x = bridge.getLaneX(1, bridge.params.lanesPerDirection - 1);
  }

  function update(dt) {
    const limitZ = bridge.totalHalfLen - 8;
    const halfW = bridge.params.deckWidth * 0.5;
    const ramps = bridge.deckRamps || [];

    // 1. Update Autonomous Traffic Vehicles (car-following + roadwork merging + natural ramp transfers!)
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];
      let desiredLane = v.baseLane;
      let speedCap = v.targetSpeed;

      // Occasional outer-lane northbound cars organically take Inter-Deck Transfer Ramps!
      if (!v.activeRamp && v.sideSign === 1 && v.baseLane === bridge.params.lanesPerDirection - 1 && (i % 3 === 0)) {
        for (const r of ramps) {
          if (r.fromDeck === v.deck && v.z >= r.zEntryStart - 2 && v.z <= r.zSlopeStart - 2) {
            v.activeRamp = r;
            break;
          }
        }
      }

      if (v.activeRamp) {
        const r = v.activeRamp;
        const targetX = v.z < r.zSlopeEnd ? r.centerX : bridge.getLaneX(1, v.baseLane);
        const dx = targetX - v.x;
        const latSpeed = Math.max(-5.5, Math.min(5.5, dx * 2.8));
        v.x += latSpeed * dt;
        const rampSpeed = Math.min(v.targetSpeed, 23);
        v.speed += (rampSpeed - v.speed) * Math.min(1, dt * 4);
        v.z += v.speed * dt;

        const y = r.getY(v.z);
        const slope = r.getSlope(v.z);
        const yaw = Math.atan2(latSpeed, Math.max(8, v.speed));
        v.mesh.position.set(v.x, y, v.z);
        v.mesh.rotation.order = "YXZ";
        v.mesh.rotation.y = yaw;
        v.mesh.rotation.x = -Math.atan(slope);

        if (v.z >= r.zExitEnd) {
          v.deck = r.toDeck;
          v.activeRamp = null;
        }
        continue;
      }

      // Check upcoming construction zones in this vehicle's lane
      for (const zone of constructionZones) {
        if (zone.deck !== v.deck || zone.sideSign !== v.sideSign) continue;
        if (zone.laneIdx !== v.baseLane) continue;
        const distToUpstream = (zone.zUpstream - v.z) * v.dir;
        const distPastEnd = (v.z - zone.zWorkEnd) * v.dir;
        if (distToUpstream < 95 && distPastEnd < 18) {
          desiredLane = zone.mergeLaneIdx;
          if (distToUpstream < 65 && distPastEnd < 5) {
            speedCap = Math.min(speedCap, 19);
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

      const accel = speedCap < v.speed ? 14 : 6.5;
      v.speed += Math.sign(speedCap - v.speed) * Math.min(Math.abs(speedCap - v.speed), accel * dt);
      v.speed = Math.max(3, v.speed);

      const dx = targetX - v.x;
      const latSpeed = Math.max(-5.2, Math.min(5.2, dx * 2.6));
      v.x += latSpeed * dt;
      const targetYaw = Math.atan2(latSpeed, Math.max(8, v.speed)) * (v.dir > 0 ? 1 : -1);
      v.yaw += (targetYaw - v.yaw) * Math.min(1, dt * 8);

      v.z += v.dir * v.speed * dt;
      if (v.z > limitZ) {
        v.z = -limitZ;
        v.x = bridge.getLaneX(v.sideSign, v.baseLane);
      } else if (v.z < -limitZ) {
        v.z = limitZ;
        v.x = bridge.getLaneX(v.sideSign, v.baseLane);
      }

      const y = bridge.getDeckY(v.z, v.deck);
      const slope = bridge.getDeckSlope(v.z);
      v.mesh.position.set(v.x, y, v.z);
      v.mesh.rotation.order = "YXZ";
      v.mesh.rotation.y = (v.dir > 0 ? 0 : Math.PI) + v.yaw;
      v.mesh.rotation.x = -Math.atan(slope) * v.dir;
    }

    // 2. Update Player GT Racer (with REAL Physical Inter-Deck Transfer Ramp Driving!)
    if (player.active) {
      playerMesh.visible = true;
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
        player.x = Math.min(player.x, halfW - 2.0);
      }

      // Detect open ramp portal mouth OR active ramp body
      let minX = 1.65;
      let maxX = halfW - 1.95;

      // Check if approaching a ramp entry portal on our current deck
      let openEntryRamp = null;
      if (!player.activeRamp) {
        for (const r of ramps) {
          if (r.fromDeck === player.deck && player.z >= r.zEntryStart - 2 && player.z <= r.zSlopeStart + 2) {
            openEntryRamp = r;
            break;
          }
        }
      }

      if (openEntryRamp) {
        // Open the outer highway portal so player can steer smoothly onto the cantilevered ramp!
        maxX = openEntryRamp.outerX;
        if (player.x > halfW + 0.65 && player.z >= openEntryRamp.zSlopeStart - 1.5) {
          player.activeRamp = openEntryRamp;
        }
      }

      // If currently driving ON an inter-deck transfer ramp:
      let py = bridge.getDeckY(player.z, player.deck);
      let pSlope = bridge.getDeckSlope(player.z);

      if (player.activeRamp) {
        const r = player.activeRamp;
        if (player.z < r.zSlopeEnd) {
          // On the inclined cantilevered steel ramp body — guardrails keep car safely on ramp!
          minX = r.innerX;
          maxX = r.outerX;
          py = r.getY(player.z);
          pSlope = r.getSlope(player.z);
        } else if (player.z <= r.zExitEnd + 2) {
          // Inside the exit merge portal onto the destination deck!
          player.deck = r.toDeck;
          minX = 1.65;
          maxX = r.outerX;
          py = bridge.getDeckY(player.z, player.deck);
          pSlope = bridge.getDeckSlope(player.z);
          // Smooth merge guide back toward outer lane if player is still far out near the end of the exit mouth
          if (player.z > r.zExitEnd - 8 && player.x > halfW - 1.95 && player.steerInput === 0) {
            player.x += (halfW - 2.4 - player.x) * Math.min(1, dt * 6);
          }
        } else {
          // Completed transfer onto destination deck!
          player.deck = r.toDeck;
          player.activeRamp = null;
          player.x = Math.min(player.x, halfW - 2.0);
          py = bridge.getDeckY(player.z, player.deck);
          pSlope = bridge.getDeckSlope(player.z);
        }
      }

      // Apply responsive steering within active road/ramp bounds
      const targetVx = -player.steerInput * 13.8;
      player.vx += (targetVx - player.vx) * Math.min(1, dt * 11);
      player.x = Math.max(minX, Math.min(maxX, player.x + player.vx * dt));
      if (player.x <= minX + 0.02 || player.x >= maxX - 0.02) player.vx *= 0.25;

      // Re-sample Y if still in openEntryRamp throat past halfW
      if (!player.activeRamp && openEntryRamp && player.x > halfW + 0.2) {
        py = openEntryRamp.getY(player.z);
        pSlope = openEntryRamp.getSlope(player.z);
      }

      // Find nearest upcoming ramp on current deck for HUD indicator
      player.nearbyRamp = null;
      if (!player.activeRamp) {
        let bestDist = 175;
        for (const r of ramps) {
          if (r.fromDeck !== player.deck) continue;
          const d = r.zEntryStart - player.z;
          if (d > -14 && d < bestDist) {
            bestDist = d;
            player.nearbyRamp = { ramp: r, dist: Math.max(0, Math.round(d)) };
          }
        }
      }

      player.y = py;
      const steerYaw = Math.atan2(player.vx, Math.max(12, player.speed)) * 0.85;
      playerMesh.position.set(player.x, py, player.z);
      playerMesh.rotation.order = "YXZ";
      playerMesh.rotation.y = steerYaw;
      playerMesh.rotation.x = -Math.atan(pSlope);
      playerMesh.rotation.z = -player.vx * 0.012;
    } else {
      playerMesh.visible = false;
      player.nearbyRamp = null;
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
