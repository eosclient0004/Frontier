import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL BRIDGE FAILURE MODES ENGINE (CABLE SNAPPING + BRIDGE SPLIT IN 2)
  - Failure Mode 1: Realistic Progressive Cable Snapping (fatigue sparks -> sequential suspender domino unzip ->
    8-node Verlet physics whipping steel ropes -> main suspension cable recoil snap -> asymmetric deck sag & 28° torsional tilt!)
  - Failure Mode 2: Bridge Splits Into 2 at any random point (or Cargo Ship smash point) -> South & North main-span halves
    decouple & hinge downward from the two towers with snapping suspenders, widening central chasm, and gravity traffic plunge!
  - Cleanly exposes sampleRoadAt(z, x, deck) so traffic, Player GT Racer, and falling shipping containers physically slide,
    tilt, and plunge off failed/split sections! (Structural jagged fracturing end-caps reserved for next milestone.)
==========================================================================================================================================*/

function createSparkTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, "rgba(255,252,220,1)");
  g.addColorStop(0.35, "rgba(255,168,52,0.92)");
  g.addColorStop(1, "rgba(255,60,12,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── Physics Verlet Whip-Cable (for snapped vertical suspenders & recoiling main suspension cables!) ──
class WhipCable {
  constructor(anchorPos, endPos, segCount, radius, mat, windPushDir = 1) {
    this.segCount = segCount;
    this.nodes = [];
    this.prev = [];
    const totalLen = anchorPos.distanceTo(endPos);
    this.segLen = totalLen / segCount;
    this.windPushDir = windPushDir;

    for (let i = 0; i <= segCount; i++) {
      const t = i / segCount;
      const p = new THREE.Vector3().lerpVectors(anchorPos, endPos, t);
      this.nodes.push(p.clone());
      // Give the bottom torn end an immediate violent recoil lash!
      const recoil = p.clone();
      if (i > segCount * 0.4) {
        recoil.x -= windPushDir * (0.45 + t * 1.15);
        recoil.y -= (0.2 + t * 0.5);
        recoil.z -= (Math.random() - 0.5) * 0.9;
      }
      this.prev.push(recoil);
    }

    const posArr = new Float32Array((segCount + 1) * 3);
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
    this.line = new THREE.Line(this.geo, mat);
    this.line.frustumCulled = false;
    this.syncGeometry();
  }

  update(dt, elapsed, windIntensity = 0.5) {
    const step = Math.min(0.033, dt);
    const g = -24.0;
    const windX = this.windPushDir * (4.5 + windIntensity * 22.0);
    const damp = 0.985;

    // Verlet integration (node 0 stays pinned to upper cable band / tower saddle!)
    for (let i = 1; i <= this.segCount; i++) {
      const n = this.nodes[i];
      const p = this.prev[i];
      const vx = (n.x - p.x) * damp;
      const vy = (n.y - p.y) * damp;
      const vz = (n.z - p.z) * damp;
      p.copy(n);
      const turb = Math.sin(elapsed * 6.5 + i * 0.9) * (1.8 + windIntensity * 7.5);
      n.x += vx + (windX + turb) * step * step;
      n.y += vy + g * step * step;
      n.z += vz + Math.cos(elapsed * 5.2 + i) * 3.5 * step * step;
    }

    // Distance constraints (4 relaxation iterations keep rope taut & realistic!)
    const diff = new THREE.Vector3();
    for (let iter = 0; iter < 4; iter++) {
      for (let i = 0; i < this.segCount; i++) {
        const a = this.nodes[i];
        const b = this.nodes[i + 1];
        diff.subVectors(b, a);
        const d = diff.length();
        if (d < 1e-4) continue;
        const err = (d - this.segLen) / d;
        if (i === 0) {
          b.addScaledVector(diff, -err);
        } else {
          a.addScaledVector(diff, err * 0.5);
          b.addScaledVector(diff, -err * 0.5);
        }
      }
    }
    this.syncGeometry();
  }

  syncGeometry() {
    const arr = this.geo.attributes.position.array;
    for (let i = 0; i <= this.segCount; i++) {
      arr[i * 3] = this.nodes[i].x;
      arr[i * 3 + 1] = this.nodes[i].y;
      arr[i * 3 + 2] = this.nodes[i].z;
    }
    this.geo.attributes.position.needsUpdate = true;
  }

  dispose() {
    this.geo.dispose();
  }
}

export function createBridgeFailureSystem() {
  const root = new THREE.Group();
  root.name = "BridgeFailureSystem";

  const whipMat = new THREE.LineBasicMaterial({ color: "#cfd6de", linewidth: 2 });
  const mainWhipMat = new THREE.LineBasicMaterial({ color: "#c95335", linewidth: 3 });

  // Metallic Snap Sparks Burst System
  const sparkTex = createSparkTexture();
  const sparkCount = 160;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 5.2,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.frustumCulled = false;
  root.add(sparkPoints);

  let bridgeRef = null;
  let origSuspenderMatrices = [];
  let origPoleMatrices = [];
  let origBulbMatrices = [];

  const whipCables = [];
  const snappedSuspenderIds = new Set();

  // Active Failure State
  const state = {
    mode: "intact", // "intact" | "cable_snap" | "split"
    elapsed: 0,
    autoRandomFail: false,
    autoTimer: 18,
    shipTriggersFailure: true,

    // Cable Snap state
    snapOriginBay: -1,
    snapSide: 1, // +1 (+X) or -1 (-X)
    snapZ: 0,
    unzipRadius: 0,
    unzipTimer: 0,
    mainCableSnapped: false,
    snappedBaySet: new Set(),

    // Split-in-2 state
    splitBayIdx: -1,
    splitZ: 0,
    southAngle: 0, // radians downward pitch from South Tower hinge (-halfMain)
    northAngle: 0, // radians downward pitch from North Tower hinge (+halfMain)
    southVel: 0,
    northVel: 0,
    southTargetAngle: 0.44, // ~25° dramatic collapse ramp
    northTargetAngle: 0.52, // ~30° asymmetric collapse
    southRoll: 0,
    northRoll: 0,
    cameraShake: 0,
    statusText: "",
  };

  // Per-bay live deformation offsets applied directly to deckBays[i].group
  let bayState = [];

  const dummy = new THREE.Object3D();
  const zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);

  function setBridge(bridge) {
    repairBridge();
    bridgeRef = bridge;
    origSuspenderMatrices = [];
    origPoleMatrices = [];
    origBulbMatrices = [];
    bayState = [];

    if (!bridge) return;

    // Snapshot pristine matrices for instant 100% lossless Repair Bridge!
    if (bridge.ropeInst) {
      for (let i = 0; i < bridge.ropeInst.count; i++) {
        const m = new THREE.Matrix4();
        bridge.ropeInst.getMatrixAt(i, m);
        origSuspenderMatrices.push(m);
      }
    }
    if (bridge.poleInst) {
      for (let i = 0; i < bridge.poleInst.count; i++) {
        const m = new THREE.Matrix4();
        bridge.poleInst.getMatrixAt(i, m);
        origPoleMatrices.push(m);
      }
    }
    if (bridge.bulbInst) {
      for (let i = 0; i < bridge.bulbInst.count; i++) {
        const m = new THREE.Matrix4();
        bridge.bulbInst.getMatrixAt(i, m);
        origBulbMatrices.push(m);
      }
    }

    for (let i = 0; i < bridge.deckBays.length; i++) {
      bayState.push({ dy: 0, dz: 0, roll: 0, pitch: 0, velY: 0, velRoll: 0 });
    }
  }

  function emitSparksAt(x, y, z, count = 24) {
    let spawned = 0;
    for (let i = 0; i < sparkCount && spawned < count; i++) {
      if (sparkVel[i].life > 0.05) continue;
      const a = Math.random() * Math.PI * 2;
      const spd = 6 + Math.random() * 18;
      sparkPos[i * 3] = x + (Math.random() - 0.5) * 2.5;
      sparkPos[i * 3 + 1] = y + (Math.random() - 0.5) * 2.5;
      sparkPos[i * 3 + 2] = z + (Math.random() - 0.5) * 2.5;
      sparkVel[i] = {
        vx: Math.cos(a) * spd,
        vy: 3 + Math.random() * 14,
        vz: Math.sin(a) * spd,
        life: 0.55 + Math.random() * 0.85,
      };
      spawned++;
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 1.0;
  }

  function snapSuspenderForBay(bayIndex, sideFilter = 0, spawnWhip = true) {
    if (!bridgeRef?.ropeInst || !bridgeRef?.suspenders) return false;
    let snappedAny = false;
    let spawnedOneWhip = false;

    for (const s of bridgeRef.suspenders) {
      if (s.bayIndex !== bayIndex) continue;
      if (sideFilter !== 0 && s.side !== sideFilter) continue;
      if (snappedSuspenderIds.has(s.instanceId)) continue;

      snappedSuspenderIds.add(s.instanceId);
      bridgeRef.ropeInst.setMatrixAt(s.instanceId, zeroMatrix);
      snappedAny = true;

      // Spawn one lively physics Verlet whip-rope per snapped bay/side pair
      if (spawnWhip && !spawnedOneWhip && whipCables.length < 36) {
        spawnedOneWhip = true;
        const topP = new THREE.Vector3(s.x, s.topY, s.z);
        const botP = new THREE.Vector3(s.x, s.bottomY, s.z);
        const wc = new WhipCable(topP, botP, 7, 0.14, whipMat, s.side);
        whipCables.push(wc);
        root.add(wc.line);
        emitSparksAt(s.x, s.topY - 0.5, s.z, 18);
      }
    }
    if (snappedAny) {
      bridgeRef.ropeInst.instanceMatrix.needsUpdate = true;
    }
    return snappedAny;
  }

  function snapMainCable(sideSign) {
    if (!bridgeRef?.mainCables || state.mainCableSnapped) return;
    state.mainCableSnapped = true;
    const cableIdx = sideSign < 0 ? 0 : 1;
    const mesh = bridgeRef.mainCables[cableIdx];
    if (mesh) mesh.visible = false;

    // Spawn two massive recoiling main-cable whip halves anchored at South & North tower saddles!
    const hm = bridgeRef.params.mainSpan / 2;
    const saddleY = bridgeRef.params.towerHeight + 1.2;
    const cableX = sideSign * (bridgeRef.params.deckWidth / 2 + 1.15);
    const midY = bridgeRef.getMainCableY(state.snapZ);

    const southWhip = new WhipCable(
      new THREE.Vector3(cableX, saddleY, -hm),
      new THREE.Vector3(cableX, midY, state.snapZ),
      16,
      0.56,
      mainWhipMat,
      sideSign
    );
    const northWhip = new WhipCable(
      new THREE.Vector3(cableX, saddleY, hm),
      new THREE.Vector3(cableX, midY, state.snapZ),
      16,
      0.56,
      mainWhipMat,
      sideSign
    );
    whipCables.push(southWhip, northWhip);
    root.add(southWhip.line, northWhip.line);
    emitSparksAt(cableX, midY, state.snapZ, 45);
    state.cameraShake = 1.0;
  }

  function pickMainSpanBayIndex(preferredZ = null) {
    if (!bridgeRef) return -1;
    const mainBays = bridgeRef.deckBays.filter((b) => b.zone === "main");
    if (mainBays.length < 6) return -1;
    // Stay at least 3 bays clear of the two concrete towers so both halves visibly hinge!
    const valid = mainBays.slice(3, mainBays.length - 3);
    if (preferredZ !== null && Number.isFinite(preferredZ)) {
      let best = valid[0];
      let bestD = Infinity;
      for (const b of valid) {
        const d = Math.abs(b.z - preferredZ);
        if (d < bestD) {
          bestD = d;
          best = b;
        }
      }
      return best.index;
    }
    return valid[Math.floor(Math.random() * valid.length)].index;
  }

  // ── Trigger Failure Mode 1: Realistic Progressive Cable Snapping ──
  function triggerCableSnap({ z = null, side = null } = {}) {
    if (!bridgeRef) return null;
    if (state.mode !== "intact") repairBridge();

    const originBay = pickMainSpanBayIndex(z);
    if (originBay < 0) return null;

    state.mode = "cable_snap";
    state.elapsed = 0;
    state.snapOriginBay = originBay;
    state.snapSide = side === -1 || side === 1 ? side : Math.random() < 0.5 ? -1 : 1;
    state.snapZ = bridgeRef.deckBays[originBay].z;
    state.unzipRadius = 0;
    state.unzipTimer = 1.15; // 1.15s realistic fatigue-creak & spark warning before first cable whips!
    state.mainCableSnapped = false;
    state.snappedBaySet.clear();
    state.cameraShake = 0.45;
    state.statusText = `CABLE FATIGUE DETECTED @ ${Math.round(state.snapZ)}m (${state.snapSide > 0 ? "+X" : "-X"} SIDE)`;

    // Immediate warning sparks on the stressed cable band!
    const cableX = state.snapSide * (bridgeRef.params.deckWidth / 2 + 1.15);
    emitSparksAt(cableX, bridgeRef.getMainCableY(state.snapZ), state.snapZ, 32);
    return { mode: "cable_snap", bayIndex: originBay, z: Math.round(state.snapZ), side: state.snapSide };
  }

  // ── Trigger Failure Mode 2: Bridge Splits Into 2 Hinged Halves at Any Random Point! ──
  function triggerBridgeSplit({ z = null } = {}) {
    if (!bridgeRef) return null;
    if (state.mode !== "intact") repairBridge();

    const splitIdx = pickMainSpanBayIndex(z);
    if (splitIdx < 0) return null;

    state.mode = "split";
    state.elapsed = 0;
    state.splitBayIdx = splitIdx;
    state.splitZ = bridgeRef.deckBays[splitIdx].z;
    state.southAngle = 0;
    state.northAngle = 0;
    state.southVel = 0;
    state.northVel = 0;
    state.southTargetAngle = 0.38 + Math.random() * 0.14; // ~22°–30°
    state.northTargetAngle = 0.42 + Math.random() * 0.14; // slightly asymmetric for realism!
    state.southRoll = 0;
    state.northRoll = 0;
    state.cameraShake = 1.0;
    state.statusText = `CRITICAL STRUCTURAL SPLIT @ ${Math.round(state.splitZ)}m — BRIDGE SEPARATING!`;

    const y = bridgeRef.getDeckY(state.splitZ, "top");
    emitSparksAt(0, y - 3, state.splitZ, 55);
    snapSuspenderForBay(splitIdx, 0, true);
    return { mode: "split", bayIndex: splitIdx, z: Math.round(state.splitZ) };
  }

  function repairBridge() {
    state.mode = "intact";
    state.elapsed = 0;
    state.snapOriginBay = -1;
    state.splitBayIdx = -1;
    state.mainCableSnapped = false;
    state.snappedBaySet.clear();
    state.cameraShake = 0;
    state.statusText = "";

    while (whipCables.length) {
      const wc = whipCables.pop();
      root.remove(wc.line);
      wc.dispose();
    }
    snappedSuspenderIds.clear();
    sparkMat.opacity = 0;

    if (!bridgeRef) return;

    // Restore every deckBay back to pristine transform
    for (let i = 0; i < bridgeRef.deckBays.length; i++) {
      const bay = bridgeRef.deckBays[i];
      bay.group.position.set(0, bay.baseY, bay.z);
      bay.group.rotation.set(-Math.atan(bay.slope), 0, 0);
      if (bayState[i]) {
        bayState[i].dy = 0;
        bayState[i].dz = 0;
        bayState[i].roll = 0;
        bayState[i].pitch = 0;
        bayState[i].velY = 0;
        bayState[i].velRoll = 0;
      }
    }

    // Restore all 184 suspenders + both main suspension cables + streetlamps
    if (bridgeRef.ropeInst && origSuspenderMatrices.length) {
      for (let i = 0; i < origSuspenderMatrices.length; i++) {
        bridgeRef.ropeInst.setMatrixAt(i, origSuspenderMatrices[i]);
      }
      bridgeRef.ropeInst.instanceMatrix.needsUpdate = true;
    }
    if (bridgeRef.mainCables) {
      bridgeRef.mainCables.forEach((c) => {
        if (c) c.visible = true;
      });
    }
    if (bridgeRef.poleInst && origPoleMatrices.length) {
      for (let i = 0; i < origPoleMatrices.length; i++) {
        bridgeRef.poleInst.setMatrixAt(i, origPoleMatrices[i]);
      }
      bridgeRef.poleInst.instanceMatrix.needsUpdate = true;
    }
    if (bridgeRef.bulbInst && origBulbMatrices.length) {
      for (let i = 0; i < origBulbMatrices.length; i++) {
        bridgeRef.bulbInst.setMatrixAt(i, origBulbMatrices[i]);
      }
      bridgeRef.bulbInst.instanceMatrix.needsUpdate = true;
    }
  }

  function syncStreetLampsToBays() {
    if (!bridgeRef?.poleInst || !bridgeRef?.bulbInst || !bridgeRef?.lampBays) return;
    let bIdx = 0;
    bridgeRef.lampBays.forEach((bay, idx) => {
      const st = bayState[bay.index];
      const y = bay.baseY + (st ? st.dy : 0);
      const z = bay.z + (st ? st.dz : 0);
      const pitch = -Math.atan(bay.slope) + (st ? st.pitch : 0);
      const roll = st ? st.roll : 0;

      dummy.position.set(0, y + 1.0, z);
      dummy.rotation.order = "YXZ";
      dummy.rotation.set(pitch, 0, roll);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      bridgeRef.poleInst.setMatrixAt(idx, dummy.matrix);

      for (const s of [-1, 1]) {
        const lx = s * 3.1;
        const ly = 10.46;
        const rx = lx * Math.cos(roll) - ly * Math.sin(roll);
        const ry = lx * Math.sin(roll) + ly * Math.cos(roll);
        dummy.position.set(rx, y + ry, z);
        dummy.rotation.set(pitch, 0, roll);
        dummy.updateMatrix();
        bridgeRef.bulbInst.setMatrixAt(bIdx++, dummy.matrix);
      }
    });
    bridgeRef.poleInst.instanceMatrix.needsUpdate = true;
    bridgeRef.bulbInst.instanceMatrix.needsUpdate = true;
  }

  // Exact failure-modified road elevation, pitch slope, roll angle, and split-chasm test for Traffic & Player!
  function sampleRoadAt(z, x = 0, deck = "top") {
    if (!bridgeRef) return { y: 54, pitchSlope: 0, roll: 0, inGap: false, collapsed: false };
    const baseY = bridgeRef.getDeckY(z, deck);
    const baseSlope = bridgeRef.getDeckSlope(z);

    if (state.mode === "intact") {
      return { y: baseY, pitchSlope: baseSlope, roll: 0, inGap: false, collapsed: false };
    }

    const hm = bridgeRef.params.mainSpan / 2;
    if (Math.abs(z) > hm) {
      return { y: baseY, pitchSlope: baseSlope, roll: 0, inGap: false, collapsed: false };
    }

    if (state.mode === "cable_snap") {
      // Smoothly interpolate bay sag & asymmetric roll across the failed suspender zone!
      const bays = bridgeRef.deckBays;
      let nearest = 0;
      let bestD = Infinity;
      for (let i = 0; i < bays.length; i++) {
        const d = Math.abs(bays[i].z - z);
        if (d < bestD) {
          bestD = d;
          nearest = i;
        }
      }
      const st = bayState[nearest] || { dy: 0, roll: 0, pitch: 0 };
      const rollYOffset = x * Math.sin(st.roll);
      return {
        y: baseY + st.dy + rollYOffset,
        pitchSlope: baseSlope - Math.tan(st.pitch),
        roll: st.roll,
        inGap: false,
        collapsed: Math.abs(st.roll) > 0.24,
      };
    }

    if (state.mode === "split") {
      // Check if vehicle has driven into the widening central chasm between the two collapsing halves!
      const zSouthTip = -hm + (state.splitZ + hm) * Math.cos(state.southAngle);
      const zNorthTip = hm - (hm - state.splitZ) * Math.cos(state.northAngle);
      if (state.elapsed > 0.55 && z > zSouthTip - 2.0 && z < zNorthTip + 2.0) {
        return { y: baseY - 12, pitchSlope: 0, roll: 0, inGap: true, collapsed: true };
      }

      if (z <= state.splitZ) {
        // South hinged half (pivots downward around z = -hm)
        const dist = Math.max(0, z + hm);
        const dropY = -dist * Math.sin(state.southAngle);
        const roll = state.southRoll * (dist / Math.max(1, state.splitZ + hm));
        return {
          y: baseY + dropY + x * Math.sin(roll),
          pitchSlope: baseSlope - Math.tan(state.southAngle),
          roll,
          inGap: false,
          collapsed: state.southAngle > 0.14,
        };
      } else {
        // North hinged half (pivots downward around z = +hm)
        const dist = Math.max(0, hm - z);
        const dropY = -dist * Math.sin(state.northAngle);
        const roll = state.northRoll * (dist / Math.max(1, hm - state.splitZ));
        return {
          y: baseY + dropY + x * Math.sin(roll),
          pitchSlope: baseSlope + Math.tan(state.northAngle),
          roll,
          inGap: false,
          collapsed: state.northAngle > 0.14,
        };
      }
    }

    return { y: baseY, pitchSlope: baseSlope, roll: 0, inGap: false, collapsed: false };
  }

  function update(dt, elapsed, windIntensity = 0.4) {
    const step = Math.min(0.05, dt);
    state.cameraShake = Math.max(0, state.cameraShake - step * 0.72);

    // Optional Random Unpredictable Failure Timer (when Auto-Fail is enabled!)
    if (state.autoRandomFail && state.mode === "intact" && bridgeRef) {
      state.autoTimer -= step;
      if (state.autoTimer <= 0) {
        state.autoTimer = 28 + Math.random() * 24;
        if (Math.random() < 0.52) triggerCableSnap();
        else triggerBridgeSplit();
      }
    }

    // Update all physics Verlet whipping cables!
    for (let i = 0; i < whipCables.length; i++) {
      whipCables[i].update(step, elapsed, windIntensity);
    }

    // Update metallic snap sparks
    if (sparkMat.opacity > 0.01) {
      let alive = 0;
      const arr = sparkGeo.attributes.position.array;
      for (let i = 0; i < sparkCount; i++) {
        const sp = sparkVel[i];
        if (sp.life > 0) {
          sp.life -= step;
          sp.vy -= 20 * step;
          arr[i * 3] += sp.vx * step;
          arr[i * 3 + 1] += sp.vy * step;
          arr[i * 3 + 2] += sp.vz * step;
          alive++;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkMat.opacity = alive > 0 ? Math.min(1, alive / 32) : 0;
    }

    if (!bridgeRef || state.mode === "intact") {
      return { mode: "intact", cameraShake: state.cameraShake, statusText: "" };
    }

    state.elapsed += step;
    const hm = bridgeRef.params.mainSpan / 2;

    // ── MODE 1: PROGRESSIVE CABLE SNAPPING (DOMINO UNZIP + ASYMMETRIC DECK SAG/TILT) ──
    if (state.mode === "cable_snap") {
      state.unzipTimer -= step;
      if (state.unzipTimer <= 0 && state.unzipRadius <= 7) {
        const r = state.unzipRadius;
        const targets = r === 0 ? [state.snapOriginBay] : [state.snapOriginBay - r, state.snapOriginBay + r];
        for (const bi of targets) {
          const bay = bridgeRef.deckBays[bi];
          if (bay && bay.zone === "main") {
            snapSuspenderForBay(bi, state.snapSide, true);
            state.snappedBaySet.add(bi);
          }
        }
        state.unzipRadius++;
        // Accelerating domino unzip interval (0.42s -> 0.24s)
        state.unzipTimer = Math.max(0.22, 0.44 - state.unzipRadius * 0.032);
        state.cameraShake = Math.max(state.cameraShake, 0.42);
        state.statusText = `CABLES SNAPPING! (${state.snappedBaySet.size} SUSPENDERS FAILED · DECK TILTING)`;

        // After 5 rings unzip, the overloaded Main Suspension Cable snaps & recoils!
        if (state.unzipRadius === 5 && !state.mainCableSnapped) {
          snapMainCable(state.snapSide);
          state.statusText = `MAIN SUSPENSION CABLE SNAPPED! — SEVERE DECK ROLL & SAG!`;
        }
      }

      // Compute realistic spring-damped asymmetric sag & torsional tilt on affected main-span bays
      const failFrac = Math.min(1, state.snappedBaySet.size / 11);
      const maxSag = -10.8 * failFrac * (state.mainCableSnapped ? 1.32 : 1.0);
      // Roll tilts downward toward the snapped cable side (+X snaps -> roll negative so +X edge drops!)
      const maxRoll = -state.snapSide * THREE.MathUtils.degToRad(26.5) * failFrac * (state.mainCableSnapped ? 1.2 : 1.0);

      for (let i = 0; i < bridgeRef.deckBays.length; i++) {
        const bay = bridgeRef.deckBays[i];
        const st = bayState[i];
        if (bay.zone !== "main") continue;

        const distBays = Math.abs(i - state.snapOriginBay);
        const towerFade = Math.sin(Math.PI * Math.max(0, Math.min(1, (bay.z + hm) / (2 * hm))));
        const influence = Math.exp(-(distBays * distBays) / Math.max(2.5, state.unzipRadius * state.unzipRadius * 0.72)) * towerFade;

        const targetDy = maxSag * influence;
        const targetRoll = maxRoll * influence + Math.sin(elapsed * 2.1 + i * 0.25) * 0.03 * influence;

        // Damped structural spring drop (feels like heavy steel yielding & bouncing slightly!)
        st.velY += ((targetDy - st.dy) * 14.0 - st.velY * 3.8) * step;
        st.dy += st.velY * step;
        st.velRoll += ((targetRoll - st.roll) * 12.0 - st.velRoll * 3.6) * step;
        st.roll += st.velRoll * step;

        // Longitudinal pitch derivative from neighbors
        const prevDy = bayState[Math.max(0, i - 1)]?.dy || 0;
        const nextDy = bayState[Math.min(bridgeRef.deckBays.length - 1, i + 1)]?.dy || 0;
        st.pitch = -Math.atan2(nextDy - prevDy, bridgeRef.params.bayLength * 2);

        bay.group.position.set(0, bay.baseY + st.dy, bay.z);
        bay.group.rotation.order = "YXZ";
        bay.group.rotation.set(-Math.atan(bay.slope) + st.pitch, 0, st.roll);
      }

      syncStreetLampsToBays();
    }

    // ── MODE 2: BRIDGE SPLITS INTO 2 HINGED HALVES (SOUTH TOWER HINGE + NORTH TOWER HINGE) ──
    if (state.mode === "split") {
      // Gravity-accelerated angular drop of both halves with damped heavy structural stop!
      const sErr = state.southTargetAngle - state.southAngle;
      state.southVel += (sErr * 3.4 - state.southVel * 2.1) * step;
      state.southAngle = Math.max(0, state.southAngle + state.southVel * step);

      // Slight 0.28s stagger on North half so it feels authentically organic, not robotic symmetry
      if (state.elapsed > 0.22) {
        const nErr = state.northTargetAngle - state.northAngle;
        state.northVel += (nErr * 3.8 - state.northVel * 2.2) * step;
        state.northAngle = Math.max(0, state.northAngle + state.northVel * step);
      }

      state.southRoll = THREE.MathUtils.degToRad(6.5) * (state.southAngle / state.southTargetAngle);
      state.northRoll = -THREE.MathUtils.degToRad(8.0) * (state.northAngle / state.northTargetAngle);

      const southHingeY = bridgeRef.getDeckY(-hm, "top");
      const northHingeY = bridgeRef.getDeckY(hm, "top");

      for (let i = 0; i < bridgeRef.deckBays.length; i++) {
        const bay = bridgeRef.deckBays[i];
        const st = bayState[i];
        if (bay.zone !== "main") continue;

        if (i <= state.splitBayIdx) {
          // Hinged at South Tower (-hm): swings downward & pulls slightly toward -Z as cosine shortens!
          const dist = bay.z - -hm;
          const newZ = -hm + dist * Math.cos(state.southAngle);
          const dropY = -dist * Math.sin(state.southAngle);
          const frac = dist / Math.max(1, state.splitZ + hm);
          st.dy = dropY;
          st.dz = newZ - bay.z;
          st.pitch = state.southAngle; // noses downward toward +Z chasm!
          st.roll = state.southRoll * frac;

          // Sequentially snap suspenders as each bay tears > 3.5m downward away from the cable!
          if (-dropY > 3.5) snapSuspenderForBay(i, 0, i % 2 === 0);

          bay.group.position.set(0, bay.baseY + st.dy, newZ);
          bay.group.rotation.order = "YXZ";
          bay.group.rotation.set(-Math.atan(bay.slope) + st.pitch, 0, st.roll);
        } else {
          // Hinged at North Tower (+hm): swings downward & pulls slightly toward +Z!
          const dist = hm - bay.z;
          const newZ = hm - dist * Math.cos(state.northAngle);
          const dropY = -dist * Math.sin(state.northAngle);
          const frac = dist / Math.max(1, hm - state.splitZ);
          st.dy = dropY;
          st.dz = newZ - bay.z;
          st.pitch = -state.northAngle; // noses downward toward -Z chasm!
          st.roll = state.northRoll * frac;

          if (-dropY > 3.5) snapSuspenderForBay(i, 0, i % 2 === 0);

          bay.group.position.set(0, bay.baseY + st.dy, newZ);
          bay.group.rotation.order = "YXZ";
          bay.group.rotation.set(-Math.atan(bay.slope) + st.pitch, 0, st.roll);
        }
      }

      if (state.southAngle > 0.25) {
        state.statusText = `BRIDGE SPLIT IN 2 @ ${Math.round(state.splitZ)}m — CHASM OPEN!`;
      }
      syncStreetLampsToBays();
    }

    return {
      mode: state.mode,
      cameraShake: state.cameraShake,
      statusText: state.statusText,
    };
  }

  function dispose() {
    repairBridge();
    whipMat.dispose();
    mainWhipMat.dispose();
    sparkGeo.dispose();
    sparkMat.dispose();
    sparkTex.dispose();
  }

  return {
    root,
    setBridge,
    triggerCableSnap,
    triggerBridgeSplit,
    repairBridge,
    sampleRoadAt,
    setAutoRandomFail: (on) => {
      state.autoRandomFail = Boolean(on);
      if (on) state.autoTimer = 10 + Math.random() * 14;
    },
    setShipTriggersFailure: (on) => {
      state.shipTriggersFailure = Boolean(on);
    },
    getShipTriggersFailure: () => state.shipTriggersFailure,
    getState: () => ({
      mode: state.mode,
      autoRandomFail: state.autoRandomFail,
      shipTriggersFailure: state.shipTriggersFailure,
      statusText: state.statusText,
      snappedSuspenders: snappedSuspenderIds.size,
      mainCableSnapped: state.mainCableSnapped,
      splitZ: state.splitZ,
    }),
    update,
    dispose,
  };
}
