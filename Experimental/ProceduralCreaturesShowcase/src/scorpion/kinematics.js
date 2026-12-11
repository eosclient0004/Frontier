import * as THREE from "three";
import { clamp, profile, smooth } from "./geometry.js";
import { solveTailTarget, evaluateTail } from "./tail-ik.js";

const axisZ = new THREE.Vector3(0, 0, 1);

export const GAIT = { period: 1.35, duty: 0.68, stride: 0.64, lift: 0.17 };

export function footCycle(time, index, side) {
  const lag = [0, 0.51, 0.08, 0.59][index];
  const phase = ((time / GAIT.period + lag + (side < 0 ? 0.5 : 0)) % 1 + 1) % 1;
  const stance = phase < GAIT.duty;
  if (stance) return { z: GAIT.stride * (0.5 - phase / GAIT.duty), y: 0, stance, phase };
  const swing = (phase - GAIT.duty) / (1 - GAIT.duty);
  return {
    z: GAIT.stride * (-0.5 + smooth(swing)),
    y: GAIT.lift * Math.pow(Math.sin(Math.PI * swing), 1.5),
    stance,
    phase
  };
}

export function solveKnee(start, end, l1, l2) {
  const delta = end.clone().sub(start), rawDistance = delta.length();
  const distance = clamp(rawDistance, Math.abs(l1 - l2) + 0.001, l1 + l2 - 0.001);
  const direction = rawDistance > 1e-6 ? delta.divideScalar(rawDistance) : new THREE.Vector3(0, -1, 0);
  const a = (l1 * l1 - l2 * l2 + distance * distance) / (2 * distance);
  const height = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const pole = new THREE.Vector3(0, 1, 0).addScaledVector(direction, -direction.y);
  if (pole.lengthSq() < 1e-6) pole.set(0, 0, 1);
  pole.normalize();
  return start.clone().addScaledVector(direction, a).addScaledVector(pole, height);
}

/**
 * Pose an anatomical 7-segment scorpion leg (Coxa -> Trochanter -> Femur -> Patella -> Tibia -> Basitarsus -> Telotarsus)
 * given a foot target in body-local space.
 */
export function poseLeg(leg, footLocal) {
  const { hip, lengths } = leg;
  const toFoot = footLocal.clone().sub(hip);
  const horizontal = toFoot.clone().setY(0);
  if (horizontal.lengthSq() < 1e-6) {
    horizontal.set(leg.side, 0, 0);
  } else {
    horizontal.normalize();
  }

  const proximal = horizontal.clone().multiplyScalar(0.993).setY(0.115).normalize();
  const p0 = hip.clone();
  const p1 = p0.clone().addScaledVector(proximal, lengths[0]);
  const p2 = p1.clone().addScaledVector(proximal, lengths[1]);
  const tibiaDir = horizontal.clone().multiplyScalar(0.74).setY(-0.67).normalize();
  const basiDir = horizontal.clone().multiplyScalar(0.96).setY(-0.28).normalize();
  const teloDir = horizontal.clone().multiplyScalar(0.995).setY(-0.10).normalize();
  const distalOffset = new THREE.Vector3()
    .addScaledVector(tibiaDir, -lengths[4])
    .addScaledVector(basiDir, -lengths[5])
    .addScaledVector(teloDir, -lengths[6]);

  let p4 = footLocal.clone().add(distalOffset);
  const kneeSpan = p4.clone().sub(p2);
  const maxKnee = lengths[2] + lengths[3] - 0.004;
  const minKnee = Math.abs(lengths[2] - lengths[3]) + 0.004;
  const spanLen = kneeSpan.length();
  if (spanLen > maxKnee) {
    p4 = p2.clone().addScaledVector(kneeSpan.normalize(), maxKnee);
  } else if (spanLen < minKnee && spanLen > 1e-6) {
    p4 = p2.clone().addScaledVector(kneeSpan.normalize(), minKnee);
  }
  const actualFoot = p4.clone().sub(distalOffset);
  const p6 = actualFoot.clone().addScaledVector(teloDir, -lengths[6]);
  const p5 = p6.clone().addScaledVector(basiDir, -lengths[5]);
  const p3 = solveKnee(p2, p4, lengths[2], lengths[3]);
  const points = [p0, p1, p2, p3, p4, p5, p6, actualFoot];
  let prev = new THREE.Quaternion();
  for (let i = 0; i < leg.links.length; i++) {
    const seg = points[i + 1].clone().sub(points[i]);
    const direction = seg.lengthSq() > 1e-8 ? seg.normalize() : axisZ.clone();
    const world = new THREE.Quaternion().setFromUnitVectors(axisZ, direction);
    leg.links[i].quaternion.copy(prev.clone().invert().multiply(world)).normalize();
    prev = world;
  }
}

export function frameQuaternion(forward, up = new THREE.Vector3(0, 1, 0)) {
  const z = forward.lengthSq() > 1e-8 ? forward.clone().normalize() : new THREE.Vector3(0, 0, 1);
  let x = up.clone().cross(z);
  if (x.lengthSq() < 1e-6) {
    const fallback = Math.abs(z.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    x = fallback.cross(z);
  }
  x.normalize();
  const y = z.clone().cross(x).normalize();
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)).normalize();
}

export function posePalpFrame(p, rig, frame, localContact = new THREE.Vector3(0, 0, 1.35)) {
  const handFrame = new THREE.Quaternion().setFromEuler(new THREE.Euler(frame.pitch, frame.yaw, frame.roll, "YXZ"));
  const scale = rig.root.scale.x || 1;

  // Compute wrist target in world space (without bogus world-X mirroring).
  const offset = localContact.clone().applyQuaternion(handFrame).multiplyScalar(scale);
  const wrist = frame.contact.clone().sub(offset);

  const inverseBody = rig.body.getWorldQuaternion(new THREE.Quaternion()).invert();
  const bodyWorldPos = rig.body.getWorldPosition(new THREE.Vector3());

  // Transform wrist target into body-local space, then into p.base's mirrored frame (base.scale.x === p.side).
  const end = wrist.sub(bodyWorldPos).multiplyScalar(1.0 / scale).applyQuaternion(inverseBody).sub(p.base.position);
  end.x *= p.side;

  const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(handFrame).applyQuaternion(inverseBody);
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(handFrame).applyQuaternion(inverseBody);
  forward.x *= p.side;
  up.x *= p.side;
  const desired = frameQuaternion(forward, up);

  const l1 = 0.86, l2 = 0.84;
  const distance = clamp(end.length(), 0.18, l1 + l2 - 0.002);
  if (end.length() > 1e-6) end.setLength(distance);
  else end.set(0, 0, distance);

  const direction = end.clone().normalize();
  const a = (l1 * l1 - l2 * l2 + distance * distance) / (2 * distance);
  const rawPole = new THREE.Vector3(1, 0.18, -0.55);
  const pole = rawPole.clone().addScaledVector(direction, -rawPole.dot(direction));
  if (pole.lengthSq() < 1e-6) pole.set(0, 1, 0).addScaledVector(direction, -direction.y);
  pole.normalize();
  const height = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const elbow = direction.clone().multiplyScalar(a).addScaledVector(pole, height);

  const femurWorld = frameQuaternion(elbow, new THREE.Vector3(0, 1, 0));
  const patellaWorld = frameQuaternion(end.clone().sub(elbow), new THREE.Vector3(0, 1, 0));
  p.femur.quaternion.copy(femurWorld);
  p.patella.quaternion.copy(femurWorld.clone().invert().multiply(patellaWorld)).normalize();
  p.hand.quaternion.copy(patellaWorld.clone().invert().multiply(desired)).normalize();
  p.finger.rotation.set(0, frame.jawAngle ?? -0.28, 0);
}

/**
 * World-space alternating tetrapod gait + terrain-planted foot-stepping solver.
 * Eliminates foot sliding: planted feet stay pinned to world terrain while the body moves,
 * triggering crisp parabolic swing steps with neighbor/contralateral stability gating.
 */
export function createTetrapodGait(rig, scale, heightAt, startPos, startYaw) {
  const cos0 = Math.cos(startYaw), sin0 = Math.sin(startYaw);
  const footRestLocal = rig.legs.map(l => l.foot.clone());

  const legStates = rig.legs.map((leg, idx) => {
    const rest = footRestLocal[idx];
    const wx = startPos.x + (rest.x * cos0 + rest.z * sin0) * scale;
    const wz = startPos.z + (-rest.x * sin0 + rest.z * cos0) * scale;
    const wy = heightAt(wx, wz) + 0.055 * scale;
    const w = new THREE.Vector3(wx, wy, wz);
    // Alternating tetrapod: Group A = [L1, R2, L3, R4], Group B = [R1, L2, R3, L4]
    const group = ((leg.side < 0 ? 0 : 1) ^ (leg.index % 2));
    return {
      leg,
      group,
      rest,
      planted: w.clone(),
      current: w.clone(),
      stepStart: w.clone(),
      stepTarget: w.clone(),
      ideal: w.clone(),
      stepping: false,
      stepT: 0,
      stepDuration: 0.22,
      liftHeight: 0.24 * scale
    };
  });

  const _footLocal = new THREE.Vector3();
  const _touchdowns = [];
  let gaitClock = 0;

  function findState(side, index) {
    return legStates.find(s => s.leg.side === side && s.leg.index === index);
  }

  function update(dt, bodyPos, bodyYaw, bodyVelWorld, yawRate, options = {}) {
    _touchdowns.length = 0;
    const speedMag = Math.hypot(bodyVelWorld.x, bodyVelWorld.z);
    const turnMag = Math.abs(yawRate);
    const effectiveVel = speedMag + turnMag * 2.2 * scale;
    const moving = effectiveVel > 0.4;
    const braceMode = !!options.braceMode;

    gaitClock += dt * (1.4 + effectiveVel * 0.14);

    const cosY = Math.cos(bodyYaw), sinY = Math.sin(bodyYaw);
    const fwdX = sinY, fwdZ = cosY;
    const rightX = cosY, rightZ = -sinY;

    // Velocity lead places foot target ahead by ~half-stride so body smoothly overtakes it during stance
    const halfStride = 0.42 * scale;
    const stepLead = braceMode ? 0.04 : (effectiveVel > 0.5 ? Math.min(0.16, halfStride / effectiveVel) : 0.0);
    const baseThreshold = (braceMode ? 0.20 : (moving ? 0.28 : 0.17)) * scale;
    const maxEmergencyDist = 1.32 * scale;
    const stepDurationBase = clamp(halfStride * 1.25 / Math.max(4.5, effectiveVel), 0.065, 0.21);

    // 1. Update ideal targets & advance active swing legs
    let activeSwings = 0;
    for (const st of legStates) {
      const stanceWiden = braceMode ? 1.07 : 1.0;
      const rx = st.rest.x * stanceWiden;
      const rz = st.rest.z + (braceMode ? 0.08 : 0.0);

      const localWX = (rx * rightX + rz * fwdX) * scale;
      const localWZ = (rx * rightZ + rz * fwdZ) * scale;
      const turnLeadX = (yawRate * localWZ) * stepLead;
      const turnLeadZ = (-yawRate * localWX) * stepLead;

      const ix = bodyPos.x + localWX + bodyVelWorld.x * stepLead + turnLeadX;
      const iz = bodyPos.z + localWZ + bodyVelWorld.z * stepLead + turnLeadZ;
      const iy = heightAt(ix, iz) + 0.055 * scale;
      st.ideal.set(ix, iy, iz);

      if (st.stepping) {
        activeSwings++;
        st.stepTarget.copy(st.ideal);
        st.stepT += dt / st.stepDuration;
        if (st.stepT >= 1.0) {
          st.stepping = false;
          st.stepT = 0;
          st.planted.copy(st.stepTarget);
          st.current.copy(st.planted);
          activeSwings--;
          _touchdowns.push(st.planted.clone());
        } else {
          const u = smooth(st.stepT);
          st.current.x = THREE.MathUtils.lerp(st.stepStart.x, st.stepTarget.x, u);
          st.current.z = THREE.MathUtils.lerp(st.stepStart.z, st.stepTarget.z, u);
          const groundY = THREE.MathUtils.lerp(st.stepStart.y, st.stepTarget.y, u);
          const arc = Math.pow(Math.sin(Math.PI * st.stepT), 0.78) * st.liftHeight;
          st.current.y = groundY + arc;
        }
      } else {
        // Keep planted foot glued to exact world terrain height (zero horizontal sliding!)
        st.planted.y = heightAt(st.planted.x, st.planted.z) + 0.055 * scale;
        const dx = st.planted.x - st.ideal.x;
        const dz = st.planted.z - st.ideal.z;
        const dist = Math.hypot(dx, dz);
        if (dist > maxEmergencyDist) {
          const k = maxEmergencyDist / dist;
          st.planted.x = st.ideal.x + dx * k;
          st.planted.z = st.ideal.z + dz * k;
          st.planted.y = heightAt(st.planted.x, st.planted.z) + 0.055 * scale;
        }
        st.current.copy(st.planted);
      }
    }

    // 2. Schedule new steps by priority (alternating tetrapod allows up to 4 non-adjacent legs in swing!)
    const candidates = legStates
      .filter(s => !s.stepping)
      .map(s => {
        const err = Math.hypot(s.ideal.x - s.planted.x, s.ideal.z - s.planted.z);
        const groupPulse = Math.sin(gaitClock * Math.PI + s.group * Math.PI) * 0.06 * scale;
        const waveBias = [0.03, 0.015, 0.008, 0.0][s.leg.index] * scale;
        return { st: s, err, score: err + groupPulse + waveBias };
      })
      .sort((a, b) => b.score - a.score);

    for (const c of candidates) {
      if (activeSwings >= 4) break;
      const st = c.st;
      const legScale = 0.85 + st.leg.index * 0.08;
      const thresh = baseThreshold * legScale;
      if (c.err < thresh) continue;

      const urgent = c.err > thresh * 1.85;

      const opp = findState(-st.leg.side, st.leg.index);
      const prevN = st.leg.index > 0 ? findState(st.leg.side, st.leg.index - 1) : null;
      const nextN = st.leg.index < 3 ? findState(st.leg.side, st.leg.index + 1) : null;

      // Never lift contralateral pair or adjacent ipsilateral neighbor unless severely stretched
      if (!urgent) {
        if (opp && opp.stepping && opp.stepT < 0.65) continue;
        if (prevN && prevN.stepping && prevN.stepT < 0.60) continue;
        if (nextN && nextN.stepping && nextN.stepT < 0.60) continue;
      }

      st.stepping = true;
      st.stepT = 0;
      st.stepDuration = stepDurationBase * (0.90 + 0.12 * (st.leg.index % 2));
      st.liftHeight = clamp(0.16 * scale + c.err * 0.25, 0.15 * scale, 0.36 * scale);
      st.stepStart.copy(st.planted);
      st.stepTarget.copy(st.ideal);
      activeSwings++;
    }

    // 3. Compute terrain-fitted chassis height, pitch & roll from the 8 foot contacts
    let sumY = 0, frontY = 0, rearY = 0, leftY = 0, rightY = 0;
    for (const st of legStates) {
      const y = st.stepping ? st.stepTarget.y : st.planted.y;
      sumY += y;
      if (st.leg.index < 2) frontY += y;
      else rearY += y;
      if (st.leg.side < 0) leftY += y;
      else rightY += y;
    }
    const avgFootY = sumY / 8;
    const terrainPitch = Math.atan2((rearY - frontY) * 0.25, 1.5 * scale);
    const terrainRoll = Math.atan2((rightY - leftY) * 0.25, 2.15 * scale);

    return {
      legStates,
      avgFootY,
      terrainPitch,
      terrainRoll,
      touchdowns: _touchdowns,
      activeSwings
    };
  }

  function applyLegsToRig() {
    rig.root.updateMatrixWorld(true);
    for (const st of legStates) {
      _footLocal.copy(st.current);
      rig.body.worldToLocal(_footLocal);
      poseLeg(st.leg, _footLocal);
    }
  }

  function reset(bodyPos, bodyYaw) {
    const cosY = Math.cos(bodyYaw), sinY = Math.sin(bodyYaw);
    for (const st of legStates) {
      const rest = st.rest;
      const wx = bodyPos.x + (rest.x * cosY + rest.z * sinY) * scale;
      const wz = bodyPos.z + (-rest.x * sinY + rest.z * cosY) * scale;
      const wy = heightAt(wx, wz) + 0.055 * scale;
      st.planted.set(wx, wy, wz);
      st.current.copy(st.planted);
      st.stepStart.copy(st.planted);
      st.stepTarget.copy(st.planted);
      st.ideal.copy(st.planted);
      st.stepping = false;
      st.stepT = 0;
    }
  }

  return {
    update,
    applyLegsToRig,
    reset,
    legStates
  };
}

export function dorsalEnvelope(z) {
  if (z >= -0.20) {
    const u = clamp((z + 0.20) / 1.58);
    return 0.77 + profile([0.19, 0.30, 0.36, 0.31, 0.16], u) + profile([0, 0.015, 0.035, 0.02, 0], u);
  }
  return profile([0.978, 1.037, 1.090, 1.111, 1.093, 1.065, 0.990, 0.875], clamp((-z - 0.17) / 1.98));
}

export function solveTailWorld(rig, targetWorld, telsonAngle, preferred) {
  const socket = rig.mesosoma.socket;
  const origin = socket.getWorldPosition(new THREE.Vector3());
  const local = socket.worldToLocal(targetWorld.clone());
  const requestedYaw = Math.atan2(local.x, local.z);
  const yaw = clamp(requestedYaw, -0.78, 0.78);
  const socketQ = socket.getWorldQuaternion(new THREE.Quaternion());
  const horizontal = targetWorld.clone().sub(origin).setY(0);
  if (horizontal.lengthSq() < 1e-6) horizontal.set(0, 0, 1);
  horizontal.normalize();
  const forward = new THREE.Vector3(horizontal.x * Math.cos(telsonAngle), -Math.sin(telsonAngle), horizontal.z * Math.cos(telsonAngle));
  forward.applyQuaternion(socketQ.clone().invert()).applyAxisAngle(new THREE.Vector3(0, 1, 0), -yaw);
  const angle = Math.atan2(-forward.y, forward.z);
  const relative = rig.body.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(socketQ);
  const originBody = rig.body.worldToLocal(origin.clone());
  const yAxis = new THREE.Vector3(0, 1, 0).applyQuaternion(relative);
  const zAxis = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)).applyQuaternion(relative);

  const solved = solveTailTarget(local.y, Math.hypot(local.x, local.z), angle, preferred, (y, z, part) => {
    const p = originBody.clone().addScaledVector(yAxis, y).addScaledVector(zAxis, z);
    if (p.z < -1.94 || p.z > 1.32 || Math.abs(p.x) > 0.78) return null;
    const r = [0.245, 0.26, 0.252, 0.235, 0.204][part] * 0.90;
    return { penetration: dorsalEnvelope(p.z) + r + 0.025 - p.y, gradientY: yAxis.y, gradientZ: zAxis.y };
  });
  const end = evaluateTail(solved.rotations).end;
  const point = socket.localToWorld(new THREE.Vector3(Math.sin(yaw) * end.z, end.y, Math.cos(yaw) * end.z));
  return { rotations: solved.rotations, yaw, point, error: point.distanceTo(targetWorld) };
}

export function applyTailFrame(rig, frame) {
  rig.tail.forEach((node, i) => node.rotation.set(frame.rotations[i], i === 0 ? frame.yaw : 0, 0, "YXZ"));
  rig.telson.rotation.set(frame.rotations[5], 0, 0);
}
