import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL REALISTIC BRIDGE FAILURE MODES ENGINE (CABLE SNAPPING + BRIDGE SPLIT IN 2)
  - Uses bay.basePitch (0 NaNs — full 3D double-deck asphalt, barriers & steel trusses remain 100% solid & visible!)
  - Real 3D Cylindrical Verlet Physics Cables (InstancedMesh thick steel/orange cable segments, NOT 1px hairlines!)
    * Snapped vertical suspenders tear free, whip violently under released tension, and FALL DOWN into the ocean/seabed!
    * Snapped giant Main Suspension Cable recoils & plunges heavily downward from tower saddles into the water/seabed!
  - Failure Mode 1 (Cable Snap): fatigue sparks -> domino suspender unzip -> violent 32° asymmetric twist ->
    main cable snaps -> unsupported central deck bays BREAK FREE & PLUNGE into the surging ocean (with giant water splashes!)
    or smash onto the dry seabed while adjacent bays hinge steeply downward!
  - Failure Mode 2 (Split Bridge in 2): main span splits cleanly at any random bay -> South & North halves hinge heavily
    downward into the ocean/seabed with snapping suspenders, giant splash plumes, and full traffic brake/plunge response!
==========================================================================================================================================*/

function createEffectTexture(kind) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  if (kind === "spark") {
    g.addColorStop(0, "rgba(255,252,220,1)");
    g.addColorStop(0.35, "rgba(255,168,52,0.92)");
    g.addColorStop(1, "rgba(255,60,12,0)");
  } else {
    g.addColorStop(0, "rgba(244,250,255,0.95)");
    g.addColorStop(0.45, "rgba(218,236,248,0.58)");
    g.addColorStop(1, "rgba(195,220,238,0)");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── Physics Verlet Steel Cable Chain (Supports both Free-Falling Snapped Suspenders & Tower-Anchored Main Cable Halves!) ──
class PhysicsCableChain {
  constructor({ startPos, endPos, segCount, radius, pinStart = false, sideSign = 1, isMain = false }) {
    this.segCount = segCount;
    this.radius = radius;
    this.pinStart = pinStart;
    this.sideSign = sideSign;
    this.isMain = isMain;
    this.alive = true;
    this.age = 0;

    this.nodes = [];
    this.prev = [];
    const totalLen = Math.max(1.0, startPos.distanceTo(endPos));
    this.segLen = totalLen / segCount;

    for (let i = 0; i <= segCount; i++) {
      const t = i / segCount;
      const p = new THREE.Vector3().lerpVectors(startPos, endPos, t);
      this.nodes.push(p.clone());

      // Initial snap recoil impulse!
      const prevP = p.clone();
      if (isMain) {
        // Giant main cable lashes violently back toward the tower & outward when severed!
        const lash = Math.pow(t, 1.4);
        prevP.x -= sideSign * (0.35 + lash * 1.4);
        prevP.y -= lash * 0.65;
        prevP.z += Math.sign(endPos.z - startPos.z) * lash * 1.2;
      } else {
        // Torn suspender tears free and whips outward & downward!
        prevP.x -= sideSign * (0.35 + Math.sin(t * Math.PI) * 0.95);
        prevP.y += (1 - t) * 0.45; // slight downward snap
        prevP.z -= (Math.random() - 0.5) * 0.6;
      }
      this.prev.push(prevP);
    }
  }

  update(dt, elapsed, windIntensity, floorY, onSplash) {
    if (!this.alive) return;
    this.age += dt;
    const step = Math.min(0.028, dt);
    const g = this.isMain ? -34.0 : -30.0;
    const windX = this.sideSign * (3.0 + windIntensity * 14.0);
    const damp = 0.986;

    const startIdx = this.pinStart ? 1 : 0;
    for (let i = startIdx; i <= this.segCount; i++) {
      const n = this.nodes[i];
      const p = this.prev[i];
      let vx = (n.x - p.x) * damp;
      let vy = (n.y - p.y) * damp;
      let vz = (n.z - p.z) * damp;

      // Water drag once submerged below floor/waterline
      if (n.y <= floorY + 0.5) {
        vx *= 0.86;
        vy *= 0.72;
        vz *= 0.86;
      }

      p.copy(n);
      const turb = Math.sin(elapsed * 5.4 + i * 0.75) * (1.2 + windIntensity * 4.5);
      n.x += vx + (windX + turb) * step * step;
      n.y += vy + g * step * step;
      n.z += vz + Math.cos(elapsed * 4.2 + i) * 2.2 * step * step;

      // Rest/drag in ocean water or dry seabed floor (never vanishes to -infinity, never hangs in midair!)
      const minY = this.isMain ? floorY - 3.0 : floorY - 12.0;
      if (n.y < minY) {
        if (!this.splashed && i >= this.segCount - 1 && onSplash) {
          this.splashed = true;
          onSplash(n.x, floorY, n.z, this.isMain ? 1.0 : 0.45);
        }
        n.y = minY;
      }
    }

    // Distance constraints (5 relaxation iterations keep heavy cables taut & crisp!)
    const diff = new THREE.Vector3();
    for (let iter = 0; iter < 5; iter++) {
      for (let i = 0; i < this.segCount; i++) {
        const a = this.nodes[i];
        const b = this.nodes[i + 1];
        diff.subVectors(b, a);
        const d = diff.length();
        if (d < 1e-4) continue;
        const err = (d - this.segLen) / d;
        if (i === 0 && this.pinStart) {
          b.addScaledVector(diff, -err);
        } else {
          a.addScaledVector(diff, err * 0.5);
          b.addScaledVector(diff, -err * 0.5);
        }
      }
    }

    // Free-falling suspenders sink cleanly out of sight after plunging well below the surface
    if (!this.pinStart && this.nodes[0].y <= floorY - 10.5 && this.age > 3.5) {
      this.alive = false;
    }
  }
}

export function createBridgeFailureSystem() {
  const root = new THREE.Group();
  root.name = "BridgeFailureSystem";

  // Real 3D Cylindrical Segment Pools for Snapped Suspenders & Giant Main Cables!
  const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 8);
  const suspWhipMat = new THREE.MeshStandardMaterial({ color: "#bfc6ce", roughness: 0.36, metalness: 0.78 });
  const mainWhipMat = new THREE.MeshStandardMaterial({ color: "#b83c24", roughness: 0.46, metalness: 0.58 });

  const MAX_SUSP_SEGS = 280;
  const MAX_MAIN_SEGS = 96;
  const suspSegInst = new THREE.InstancedMesh(cylGeo, suspWhipMat, MAX_SUSP_SEGS);
  const mainSegInst = new THREE.InstancedMesh(cylGeo, mainWhipMat, MAX_MAIN_SEGS);
  suspSegInst.frustumCulled = false;
  mainSegInst.frustumCulled = false;
  suspSegInst.count = 0;
  mainSegInst.count = 0;
  root.add(suspSegInst, mainSegInst);

  // Metallic Snap Sparks + Giant Ocean/Dust Collapse Splash Plumes!
  const sparkTex = createEffectTexture("spark");
  const splashTex = createEffectTexture("splash");

  const sparkCount = 180;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 5.5,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.frustumCulled = false;
  root.add(sparkPoints);

  const splashCount = 240;
  const splashPos = new Float32Array(splashCount * 3);
  const splashVel = Array.from({ length: splashCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const splashGeo = new THREE.BufferGeometry();
  splashGeo.setAttribute("position", new THREE.BufferAttribute(splashPos, 3));
  const splashMat = new THREE.PointsMaterial({
    map: splashTex,
    color: new THREE.Color("#e2f0fa"),
    size: 24,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const splashPoints = new THREE.Points(splashGeo, splashMat);
  splashPoints.frustumCulled = false;
  root.add(splashPoints);

  let bridgeRef = null;
  let origSuspenderMatrices = [];
  let origBandMatrices = [];
  let origPoleMatrices = [];
  let origBulbMatrices = [];

  const cableChains = [];
  const snappedSuspenderIds = new Set();
  const hiddenBandIds = new Set();

  const state = {
    mode: "intact", // "intact" | "cable_snap" | "split"
    elapsed: 0,
    autoRandomFail: false,
    autoTimer: 18,
    shipTriggersFailure: true,

    // Cable Snap Collapse state
    snapOriginBay: -1,
    snapSide: 1,
    snapZ: 0,
    unzipRadius: 0,
    unzipTimer: 0,
    mainCableSnapped: false,
    snappedBaySet: new Set(),

    // Split-in-2 Collapse state
    splitBayIdx: -1,
    splitZ: 0,
    southAngle: 0,
    northAngle: 0,
    southVel: 0,
    northVel: 0,
    southTargetAngle: 0.56,
    northTargetAngle: 0.62,
    southRoll: 0,
    northRoll: 0,
    southSplashed: false,
    northSplashed: false,

    cameraShake: 0,
    statusText: "",
  };

  // Per-bay live physical collapse state
  // dropped = bay physically tore free and plunged under gravity into water/seabed!
  let bayState = [];

  const dummy = new THREE.Object3D();
  const zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
  const upAxis = new THREE.Vector3(0, 1, 0);
  const tmpDir = new THREE.Vector3();
  const tmpMid = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  const tmpScale = new THREE.Vector3();
  const tmpMat = new THREE.Matrix4();

  function setBridge(bridge) {
    repairBridge();
    bridgeRef = bridge;
    origSuspenderMatrices = [];
    origBandMatrices = [];
    origPoleMatrices = [];
    origBulbMatrices = [];
    bayState = [];

    if (!bridge) return;

    if (bridge.mats?.cable?.color) {
      mainWhipMat.color.set(bridge.params.paintColor || "#b83c24");
    }

    if (bridge.ropeInst) {
      for (let i = 0; i < bridge.ropeInst.count; i++) {
        const m = new THREE.Matrix4();
        bridge.ropeInst.getMatrixAt(i, m);
        origSuspenderMatrices.push(m);
      }
    }
    if (bridge.bandInst) {
      for (let i = 0; i < bridge.bandInst.count; i++) {
        const m = new THREE.Matrix4();
        bridge.bandInst.getMatrixAt(i, m);
        origBandMatrices.push(m);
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
      bayState.push({
        dy: 0,
        dz: 0,
        dx: 0,
        roll: 0,
        pitch: 0,
        velY: 0,
        velRoll: 0,
        velPitch: 0,
        dropped: false,
        splashed: false,
      });
    }
  }

  function emitSparksAt(x, y, z, count = 24) {
    let spawned = 0;
    for (let i = 0; i < sparkCount && spawned < count; i++) {
      if (sparkVel[i].life > 0.05) continue;
      const a = Math.random() * Math.PI * 2;
      const spd = 6 + Math.random() * 19;
      sparkPos[i * 3] = x + (Math.random() - 0.5) * 3;
      sparkPos[i * 3 + 1] = y + (Math.random() - 0.5) * 3;
      sparkPos[i * 3 + 2] = z + (Math.random() - 0.5) * 3;
      sparkVel[i] = {
        vx: Math.cos(a) * spd,
        vy: 4 + Math.random() * 15,
        vz: Math.sin(a) * spd,
        life: 0.55 + Math.random() * 0.9,
      };
      spawned++;
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 1.0;
  }

  function emitSplashAt(x, y, z, power = 1.0, isDry = false) {
    splashMat.color.set(isDry ? "#d5ba92" : "#e2f0fa");
    const count = Math.round(28 * power);
    let spawned = 0;
    for (let i = 0; i < splashCount && spawned < count; i++) {
      if (splashVel[i].life > 0.05) continue;
      const a = Math.random() * Math.PI * 2;
      const spd = (5 + Math.random() * 18) * power;
      splashPos[i * 3] = x + (Math.random() - 0.5) * 18;
      splashPos[i * 3 + 1] = y + 1.5;
      splashPos[i * 3 + 2] = z + (Math.random() - 0.5) * 14;
      splashVel[i] = {
        vx: Math.cos(a) * spd,
        vy: (12 + Math.random() * 20) * power,
        vz: Math.sin(a) * spd,
        life: 1.0 + Math.random() * 1.1,
      };
      spawned++;
    }
    splashGeo.attributes.position.needsUpdate = true;
    splashMat.opacity = 0.88;
  }

  function hideBandForBay(bayIndex, sideFilter = 0) {
    if (!bridgeRef?.bandInst || !bridgeRef?.bandMeta) return;
    let changed = false;
    for (const bm of bridgeRef.bandMeta) {
      if (bm.bayIndex !== bayIndex) continue;
      if (sideFilter !== 0 && bm.side !== sideFilter) continue;
      if (hiddenBandIds.has(bm.instanceId)) continue;
      hiddenBandIds.add(bm.instanceId);
      bridgeRef.bandInst.setMatrixAt(bm.instanceId, zeroMatrix);
      changed = true;
    }
    if (changed) bridgeRef.bandInst.instanceMatrix.needsUpdate = true;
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

      if (spawnWhip && !spawnedOneWhip && cableChains.length < 34) {
        spawnedOneWhip = true;
        // Free-falling torn steel suspender rope (pinStart = false -> whips violently & PLUNGES DOWN instead of hanging in air!)
        const chain = new PhysicsCableChain({
          startPos: new THREE.Vector3(s.x, s.topY, s.z),
          endPos: new THREE.Vector3(s.x, s.bottomY, s.z),
          segCount: 6,
          radius: 0.16,
          pinStart: false,
          sideSign: s.side,
          isMain: false,
        });
        cableChains.push(chain);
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

    // Hide ALL remaining suspenders & cable bands along the main span on that snapped cable side (ZERO floating cables or clamps!)
    for (const bay of bridgeRef.deckBays) {
      if (bay.zone === "main") {
        snapSuspenderForBay(bay.index, sideSign, false);
        hideBandForBay(bay.index, sideSign);
      }
    }

    // Spawn TWO thick 3D cylindrical recoiling Main Suspension Cable halves pinned ONLY at the South & North tower saddles
    // -> they whip back violently and PLUNGE heavily downward into the ocean / dry seabed!
    const hm = bridgeRef.params.mainSpan / 2;
    const saddleY = bridgeRef.params.towerHeight + 1.2;
    const cableX = sideSign * (bridgeRef.params.deckWidth / 2 + 1.15);
    const midY = bridgeRef.getMainCableY(state.snapZ);

    const southMain = new PhysicsCableChain({
      startPos: new THREE.Vector3(cableX, saddleY, -hm),
      endPos: new THREE.Vector3(cableX, midY, state.snapZ),
      segCount: 18,
      radius: bridgeRef.params.cableRadius || 0.58,
      pinStart: true,
      sideSign,
      isMain: true,
    });
    const northMain = new PhysicsCableChain({
      startPos: new THREE.Vector3(cableX, saddleY, hm),
      endPos: new THREE.Vector3(cableX, midY, state.snapZ),
      segCount: 18,
      radius: bridgeRef.params.cableRadius || 0.58,
      pinStart: true,
      sideSign,
      isMain: true,
    });
    cableChains.push(southMain, northMain);
    emitSparksAt(cableX, midY, state.snapZ, 50);
    state.cameraShake = 1.0;
  }

  function pickMainSpanBayIndex(preferredZ = null) {
    if (!bridgeRef) return -1;
    const mainBays = bridgeRef.deckBays.filter((b) => b.zone === "main");
    if (mainBays.length < 8) return -1;
    const valid = mainBays.slice(4, mainBays.length - 4);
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

  // ── Mode 1: Realistic Progressive Cable Snapping -> Catastrophic Asymmetric Deck Collapse & Plunge! ──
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
    state.unzipTimer = 0.85;
    state.mainCableSnapped = false;
    state.snappedBaySet.clear();
    state.cameraShake = 0.5;
    state.statusText = `CABLE FATIGUE @ ${Math.round(state.snapZ)}m (${state.snapSide > 0 ? "+X" : "-X"} SIDE) — SUSPENDERS FAILING!`;

    const cableX = state.snapSide * (bridgeRef.params.deckWidth / 2 + 1.15);
    emitSparksAt(cableX, bridgeRef.getMainCableY(state.snapZ), state.snapZ, 36);
    return { mode: "cable_snap", bayIndex: originBay, z: Math.round(state.snapZ), side: state.snapSide };
  }

  // ── Mode 2: Bridge Splits Into 2 Hinged Halves Plunging Into Ocean / Seabed! ──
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
    state.southTargetAngle = 0.52 + Math.random() * 0.14; // ~30°–38° plunging into water/seabed!
    state.northTargetAngle = 0.56 + Math.random() * 0.14;
    state.southRoll = 0;
    state.northRoll = 0;
    state.southSplashed = false;
    state.northSplashed = false;
    state.cameraShake = 1.0;
    state.statusText = `BRIDGE SPLITTING IN 2 @ ${Math.round(state.splitZ)}m — SPAN COLLAPSING!`;

    const y = bridgeRef.getDeckY(state.splitZ, "top");
    emitSparksAt(0, y - 3, state.splitZ, 60);
    snapSuspenderForBay(splitIdx, 0, true);
    if (bridgeRef.gantries) bridgeRef.gantries.visible = false;
    if (bridgeRef.rampRoot) bridgeRef.rampRoot.visible = false;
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

    cableChains.length = 0;
    suspSegInst.count = 0;
    mainSegInst.count = 0;
    snappedSuspenderIds.clear();
    hiddenBandIds.clear();
    sparkMat.opacity = 0;
    splashMat.opacity = 0;

    if (!bridgeRef) return;

    // Restore every deckBay using its exact pristine basePitch (ZERO NaNs!)
    for (let i = 0; i < bridgeRef.deckBays.length; i++) {
      const bay = bridgeRef.deckBays[i];
      const basePitch = Number.isFinite(bay.basePitch) ? bay.basePitch : 0;
      bay.group.position.set(0, bay.baseY, bay.z);
      bay.group.rotation.set(basePitch, 0, 0);
      bay.group.visible = true;
      if (bayState[i]) {
        bayState[i].dy = 0;
        bayState[i].dz = 0;
        bayState[i].dx = 0;
        bayState[i].roll = 0;
        bayState[i].pitch = 0;
        bayState[i].velY = 0;
        bayState[i].velRoll = 0;
        bayState[i].velPitch = 0;
        bayState[i].dropped = false;
        bayState[i].splashed = false;
      }
    }

    if (bridgeRef.gantries) bridgeRef.gantries.visible = true;
    if (bridgeRef.rampRoot) bridgeRef.rampRoot.visible = true;

    if (bridgeRef.ropeInst && origSuspenderMatrices.length) {
      for (let i = 0; i < origSuspenderMatrices.length; i++) {
        bridgeRef.ropeInst.setMatrixAt(i, origSuspenderMatrices[i]);
      }
      bridgeRef.ropeInst.instanceMatrix.needsUpdate = true;
    }
    if (bridgeRef.bandInst && origBandMatrices.length) {
      for (let i = 0; i < origBandMatrices.length; i++) {
        bridgeRef.bandInst.setMatrixAt(i, origBandMatrices[i]);
      }
      bridgeRef.bandInst.instanceMatrix.needsUpdate = true;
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
      const basePitch = Number.isFinite(bay.basePitch) ? bay.basePitch : 0;
      if (st?.dropped && st.dy < -30) {
        bridgeRef.poleInst.setMatrixAt(idx, zeroMatrix);
        bridgeRef.bulbInst.setMatrixAt(bIdx++, zeroMatrix);
        bridgeRef.bulbInst.setMatrixAt(bIdx++, zeroMatrix);
        return;
      }
      const x = st ? st.dx : 0;
      const y = bay.baseY + (st ? st.dy : 0);
      const z = bay.z + (st ? st.dz : 0);
      const pitch = basePitch + (st ? st.pitch : 0);
      const roll = st ? st.roll : 0;

      dummy.position.set(x, y + 1.0, z);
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
        dummy.position.set(x + rx, y + ry, z);
        dummy.rotation.set(pitch, 0, roll);
        dummy.updateMatrix();
        bridgeRef.bulbInst.setMatrixAt(bIdx++, dummy.matrix);
      }
    });
    bridgeRef.poleInst.instanceMatrix.needsUpdate = true;
    bridgeRef.bulbInst.instanceMatrix.needsUpdate = true;
  }

  function render3DCableChains() {
    let sCount = 0;
    let mCount = 0;
    for (let c = 0; c < cableChains.length; c++) {
      const ch = cableChains[c];
      if (!ch.alive) continue;
      for (let i = 0; i < ch.segCount; i++) {
        const a = ch.nodes[i];
        const b = ch.nodes[i + 1];
        tmpDir.subVectors(b, a);
        const len = tmpDir.length();
        if (len < 0.01) continue;
        tmpMid.addVectors(a, b).multiplyScalar(0.5);
        tmpQuat.setFromUnitVectors(upAxis, tmpDir.divideScalar(len));
        tmpScale.set(ch.radius, len * 1.03, ch.radius);
        tmpMat.compose(tmpMid, tmpQuat, tmpScale);

        if (ch.isMain) {
          if (mCount < MAX_MAIN_SEGS) mainSegInst.setMatrixAt(mCount++, tmpMat);
        } else {
          if (sCount < MAX_SUSP_SEGS) suspSegInst.setMatrixAt(sCount++, tmpMat);
        }
      }
    }
    suspSegInst.count = sCount;
    mainSegInst.count = mCount;
    suspSegInst.instanceMatrix.needsUpdate = true;
    mainSegInst.instanceMatrix.needsUpdate = true;
  }

  // Exact failure-modified road state for Traffic, Player GT Racer & Falling Shipping Containers!
  function sampleRoadAt(z, x = 0, deck = "top") {
    if (!bridgeRef) return { y: 54, pitchSlope: 0, roll: 0, inGap: false, collapsed: false, hazardZ: null };
    const baseY = bridgeRef.getDeckY(z, deck);
    const baseSlope = bridgeRef.getDeckSlope(z);

    if (state.mode === "intact") {
      return { y: baseY, pitchSlope: baseSlope, roll: 0, inGap: false, collapsed: false, hazardZ: null };
    }

    const hm = bridgeRef.params.mainSpan / 2;
    const hazardZ = state.mode === "split" ? state.splitZ : state.snapZ;
    if (Math.abs(z) > hm) {
      return { y: baseY, pitchSlope: baseSlope, roll: 0, inGap: false, collapsed: false, hazardZ };
    }

    if (state.mode === "cable_snap") {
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
      const st = bayState[nearest];
      if (!st) return { y: baseY, pitchSlope: baseSlope, roll: 0, inGap: false, collapsed: false, hazardZ };
      // If this deck bay physically broke away and plunged into the ocean/seabed, cars fall right into the gap!
      if (st.dropped) {
        return { y: baseY + st.dy, pitchSlope: 0, roll: st.roll, inGap: true, collapsed: true, hazardZ };
      }
      const rollYOffset = x * Math.sin(st.roll);
      return {
        y: baseY + st.dy + rollYOffset,
        pitchSlope: baseSlope - Math.tan(st.pitch),
        roll: st.roll,
        inGap: false,
        collapsed: Math.abs(st.roll) > 0.16 || st.dy < -3.5,
        hazardZ,
      };
    }

    if (state.mode === "split") {
      const zSouthTip = -hm + (state.splitZ + hm) * Math.cos(state.southAngle);
      const zNorthTip = hm - (hm - state.splitZ) * Math.cos(state.northAngle);
      if (state.elapsed > 0.35 && z > zSouthTip - 2.5 && z < zNorthTip + 2.5) {
        return { y: baseY - 14, pitchSlope: 0, roll: 0, inGap: true, collapsed: true, hazardZ };
      }

      if (z <= state.splitZ) {
        const dist = Math.max(0, z + hm);
        const dropY = -dist * Math.sin(state.southAngle);
        const roll = state.southRoll * (dist / Math.max(1, state.splitZ + hm));
        return {
          y: baseY + dropY + x * Math.sin(roll),
          pitchSlope: baseSlope - Math.tan(state.southAngle),
          roll,
          inGap: false,
          collapsed: state.southAngle > 0.12,
          hazardZ,
        };
      } else {
        const dist = Math.max(0, hm - z);
        const dropY = -dist * Math.sin(state.northAngle);
        const roll = state.northRoll * (dist / Math.max(1, hm - state.splitZ));
        return {
          y: baseY + dropY + x * Math.sin(roll),
          pitchSlope: baseSlope + Math.tan(state.northAngle),
          roll,
          inGap: false,
          collapsed: state.northAngle > 0.12,
          hazardZ,
        };
      }
    }

    return { y: baseY, pitchSlope: baseSlope, roll: 0, inGap: false, collapsed: false, hazardZ };
  }

  function update(dt, elapsed, windIntensity = 0.4, surfaceFloorY = 34.0, isDrySeabed = false) {
    const step = Math.min(0.05, dt);
    state.cameraShake = Math.max(0, state.cameraShake - step * 0.72);

    if (state.autoRandomFail && state.mode === "intact" && bridgeRef) {
      state.autoTimer -= step;
      if (state.autoTimer <= 0) {
        state.autoTimer = 28 + Math.random() * 24;
        if (Math.random() < 0.52) triggerCableSnap();
        else triggerBridgeSplit();
      }
    }

    // Update all 3D Verlet physics cable chains (with splash on water/seabed impact!)
    for (let i = 0; i < cableChains.length; i++) {
      cableChains[i].update(step, elapsed, windIntensity, surfaceFloorY, (sx, sy, sz, pwr) => {
        emitSplashAt(sx, sy, sz, pwr, isDrySeabed);
      });
    }
    render3DCableChains();

    // Update sparks
    if (sparkMat.opacity > 0.01) {
      let alive = 0;
      const arr = sparkGeo.attributes.position.array;
      for (let i = 0; i < sparkCount; i++) {
        const sp = sparkVel[i];
        if (sp.life > 0) {
          sp.life -= step;
          sp.vy -= 22 * step;
          arr[i * 3] += sp.vx * step;
          arr[i * 3 + 1] += sp.vy * step;
          arr[i * 3 + 2] += sp.vz * step;
          alive++;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkMat.opacity = alive > 0 ? Math.min(1, alive / 32) : 0;
    }

    // Update giant ocean/dust collapse splash plumes
    if (splashMat.opacity > 0.01) {
      let alive = 0;
      const arr = splashGeo.attributes.position.array;
      for (let i = 0; i < splashCount; i++) {
        const sp = splashVel[i];
        if (sp.life > 0) {
          sp.life -= step;
          sp.vy -= 20 * step;
          arr[i * 3] += sp.vx * step;
          arr[i * 3 + 1] += sp.vy * step;
          arr[i * 3 + 2] += sp.vz * step;
          alive++;
        }
      }
      splashGeo.attributes.position.needsUpdate = true;
      splashMat.opacity = alive > 0 ? Math.min(0.88, alive / 28) : 0;
    }

    if (!bridgeRef || state.mode === "intact") {
      return { mode: "intact", cameraShake: state.cameraShake, statusText: "" };
    }

    state.elapsed += step;
    const hm = bridgeRef.params.mainSpan / 2;

    // ── MODE 1: PROGRESSIVE CABLE SNAP -> TWIST -> MAIN CABLE BREAK -> REAL DECK PLUNGE! ──
    if (state.mode === "cable_snap") {
      state.unzipTimer -= step;
      if (state.unzipTimer <= 0 && state.unzipRadius <= 8) {
        const r = state.unzipRadius;
        const targets = r === 0 ? [state.snapOriginBay] : [state.snapOriginBay - r, state.snapOriginBay + r];
        for (const bi of targets) {
          const bay = bridgeRef.deckBays[bi];
          if (bay && bay.zone === "main") {
            snapSuspenderForBay(bi, state.snapSide, true);
            hideBandForBay(bi, state.snapSide);
            state.snappedBaySet.add(bi);
          }
        }
        state.unzipRadius++;
        state.unzipTimer = Math.max(0.18, 0.36 - state.unzipRadius * 0.025);
        state.cameraShake = Math.max(state.cameraShake, 0.45);
        state.statusText = `CABLES SNAPPING! (${state.snappedBaySet.size} SUSPENDERS FAILED — DECK BUCKLING)`;

        // After 4 rings fail, the giant Main Suspension Cable snaps & the central bays break loose and PLUNGE!
        if (state.unzipRadius === 4 && !state.mainCableSnapped) {
          snapMainCable(state.snapSide);
          if (bridgeRef.gantries) bridgeRef.gantries.visible = false;
          if (bridgeRef.rampRoot) bridgeRef.rampRoot.visible = false;
          state.statusText = `MAIN CABLE SNAPPED! — BRIDGE DECK COLLAPSING INTO ${isDrySeabed ? "CANYON" : "OCEAN"}!`;
        }
      }

      const failFrac = Math.min(1, state.snappedBaySet.size / 9);
      const collapseRestFloorY = isDrySeabed ? 2.5 : surfaceFloorY - 9.0;

      for (let i = 0; i < bridgeRef.deckBays.length; i++) {
        const bay = bridgeRef.deckBays[i];
        const st = bayState[i];
        if (bay.zone !== "main") continue;

        const basePitch = Number.isFinite(bay.basePitch) ? bay.basePitch : 0;
        const distBays = Math.abs(i - state.snapOriginBay);

        // Once the main cable snaps, the central 7 bays (±3 around failure point) tear loose & plunge under real gravity!
        if (state.mainCableSnapped && distBays <= 3 && !st.dropped) {
          if (state.elapsed > 2.2 + distBays * 0.22) {
            st.dropped = true;
            st.velY = -3.0 - (3 - distBays) * 1.4;
            st.velRoll = -state.snapSide * (0.42 + (distBays % 2) * 0.18);
            st.velPitch = (i < state.snapOriginBay ? 0.25 : -0.25);
            // Snap opposite-side suspenders too as the bay tears free!
            snapSuspenderForBay(i, -state.snapSide, true);
            hideBandForBay(i, -state.snapSide);
            emitSparksAt(0, bay.baseY + st.dy, bay.z, 22);
          }
        }

        if (st.dropped) {
          // Real gravity plunge down into the surging waves or dry seabed canyon!
          const curY = bay.baseY + st.dy;
          if (curY > collapseRestFloorY) {
            st.velY -= 24.0 * step;
            st.dy += st.velY * step;
            st.dx += state.snapSide * 2.4 * step;
            st.roll += st.velRoll * step;
            st.pitch += st.velPitch * step;

            // Giant water splash / seabed dust burst right when the collapsing steel truss hits the surface!
            if (!st.splashed && bay.baseY + st.dy <= surfaceFloorY + 4.5) {
              st.splashed = true;
              emitSplashAt(st.dx, surfaceFloorY, bay.z, 1.35, isDrySeabed);
              state.cameraShake = Math.max(state.cameraShake, 0.72);
            }
          } else {
            // Settles crooked & half-submerged in the ocean waves / crashed on dry seabed
            st.dy = collapseRestFloorY - bay.baseY;
            st.velY = 0;
            st.velRoll *= 0.85;
            st.velPitch *= 0.85;
          }
        } else {
          // Remaining intact bays next to the collapsed gap sag & bank steeply toward the snapped side!
          const towerFade = Math.sin(Math.PI * Math.max(0, Math.min(1, (bay.z + hm) / (2 * hm))));
          const influence = Math.exp(-(distBays * distBays) / Math.max(4.5, state.unzipRadius * state.unzipRadius * 0.85)) * towerFade;
          const targetDy = -16.5 * failFrac * (state.mainCableSnapped ? 1.45 : 0.85) * influence;
          const targetRoll =
            -state.snapSide * THREE.MathUtils.degToRad(34.0) * failFrac * (state.mainCableSnapped ? 1.25 : 0.9) * influence;

          st.velY += ((targetDy - st.dy) * 12.0 - st.velY * 3.6) * step;
          st.dy += st.velY * step;
          st.velRoll += ((targetRoll - st.roll) * 11.0 - st.velRoll * 3.4) * step;
          st.roll += st.velRoll * step;

          const prevDy = bayState[Math.max(0, i - 1)]?.dropped ? st.dy - 6 : bayState[Math.max(0, i - 1)]?.dy || 0;
          const nextDy = bayState[Math.min(bridgeRef.deckBays.length - 1, i + 1)]?.dropped ? st.dy - 6 : bayState[Math.min(bridgeRef.deckBays.length - 1, i + 1)]?.dy || 0;
          st.pitch = -Math.atan2(nextDy - prevDy, bridgeRef.params.bayLength * 2);
        }

        bay.group.position.set(st.dx, bay.baseY + st.dy, bay.z + st.dz);
        bay.group.rotation.order = "YXZ";
        bay.group.rotation.set(basePitch + st.pitch, 0, st.roll);
      }

      syncStreetLampsToBays();
    }

    // ── MODE 2: BRIDGE SPLITS INTO 2 HINGED HALVES PLUNGING INTO OCEAN / DRY SEABED! ──
    if (state.mode === "split") {
      // Gravity-accelerated angular collapse of both South & North halves
      const sErr = state.southTargetAngle - state.southAngle;
      state.southVel += (sErr * 4.2 - state.southVel * 1.9) * step;
      state.southAngle = Math.max(0, state.southAngle + state.southVel * step);

      if (state.elapsed > 0.2) {
        const nErr = state.northTargetAngle - state.northAngle;
        state.northVel += (nErr * 4.5 - state.northVel * 1.9) * step;
        state.northAngle = Math.max(0, state.northAngle + state.northVel * step);
      }

      state.southRoll = THREE.MathUtils.degToRad(8.5) * (state.southAngle / state.southTargetAngle);
      state.northRoll = -THREE.MathUtils.degToRad(10.0) * (state.northAngle / state.northTargetAngle);

      for (let i = 0; i < bridgeRef.deckBays.length; i++) {
        const bay = bridgeRef.deckBays[i];
        const st = bayState[i];
        if (bay.zone !== "main") continue;
        const basePitch = Number.isFinite(bay.basePitch) ? bay.basePitch : 0;

        if (i <= state.splitBayIdx) {
          const dist = bay.z - -hm;
          const newZ = -hm + dist * Math.cos(state.southAngle);
          const dropY = -dist * Math.sin(state.southAngle);
          const frac = dist / Math.max(1, state.splitZ + hm);
          st.dy = dropY;
          st.dz = newZ - bay.z;
          st.pitch = state.southAngle;
          st.roll = state.southRoll * frac;

          if (-dropY > 3.0) {
            snapSuspenderForBay(i, 0, i % 2 === 0);
            hideBandForBay(i, 0);
          }
          if (i === state.splitBayIdx && !state.southSplashed && bay.baseY + dropY <= surfaceFloorY + 6.0) {
            state.southSplashed = true;
            emitSplashAt(0, surfaceFloorY, newZ, 1.8, isDrySeabed);
            state.cameraShake = Math.max(state.cameraShake, 0.85);
          }

          bay.group.position.set(0, bay.baseY + st.dy, newZ);
          bay.group.rotation.order = "YXZ";
          bay.group.rotation.set(basePitch + st.pitch, 0, st.roll);
        } else {
          const dist = hm - bay.z;
          const newZ = hm - dist * Math.cos(state.northAngle);
          const dropY = -dist * Math.sin(state.northAngle);
          const frac = dist / Math.max(1, hm - state.splitZ);
          st.dy = dropY;
          st.dz = newZ - bay.z;
          st.pitch = -state.northAngle;
          st.roll = state.northRoll * frac;

          if (-dropY > 3.0) {
            snapSuspenderForBay(i, 0, i % 2 === 0);
            hideBandForBay(i, 0);
          }
          if (i === state.splitBayIdx + 1 && !state.northSplashed && bay.baseY + dropY <= surfaceFloorY + 6.0) {
            state.northSplashed = true;
            emitSplashAt(0, surfaceFloorY, newZ, 1.8, isDrySeabed);
            state.cameraShake = Math.max(state.cameraShake, 0.85);
          }

          bay.group.position.set(0, bay.baseY + st.dy, newZ);
          bay.group.rotation.order = "YXZ";
          bay.group.rotation.set(basePitch + st.pitch, 0, st.roll);
        }
      }

      if (state.southAngle > 0.22) {
        state.statusText = `BRIDGE SPLIT IN 2 @ ${Math.round(state.splitZ)}m — HALVES COLLAPSED!`;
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
    cylGeo.dispose();
    suspWhipMat.dispose();
    mainWhipMat.dispose();
    sparkGeo.dispose();
    sparkMat.dispose();
    sparkTex.dispose();
    splashGeo.dispose();
    splashMat.dispose();
    splashTex.dispose();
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
      droppedBayCount: bayState.filter((b) => b.dropped).length,
      splitZ: state.splitZ,
    }),
    update,
    dispose,
  };
}
