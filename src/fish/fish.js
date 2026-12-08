// ---------------------------------------------------------------------------
// fish.js — assembles a complete, animated specimen from species data.
// Textures are generated once per species and shared; materials/uniforms are
// per-instance so every fish can swim on its own beat.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { buildSpeciesGeometry, SPECIES_DEFS } from './species.js';
import { createBodyGeometry, createEyeGeometry, sampleSpines } from './geometry.js';
import { buildBodyTextures, paintFin, paintEye } from './textures.js';
import { createBodyMaterial, createFinMaterial, createEyeMaterial, createSkinMaterial, makeFishUniforms } from './materials.js';

const texCache = new Map();
const eyeCache = new Map();

export function getSpeciesTextures(id, onProgress) {
  if (texCache.has(id)) return texCache.get(id);
  const body = buildBodyTextures(id);
  const def = SPECIES_DEFS[id];
  const fins = {};
  for (const [style, cfg] of Object.entries(def.finStyles)) {
    fins[style] = paintFin(cfg, style === 'pectoral' || style === 'pelvic' ? 256 : 512, style === 'pectoral' || style === 'pelvic' ? 256 : 512);
  }
  const eyes = {};
  for (const e of def.eyes) {
    const key = e.iris + e.irisInner;
    if (!eyeCache.has(key)) eyeCache.set(key, paintEye({ iris: e.iris, irisInner: e.irisInner, limbus: e.limbus }));
    eyes[key] = eyeCache.get(key);
  }
  const out = { body, fins, eyes };
  texCache.set(id, out);
  if (onProgress) onProgress(id);
  return out;
}

let dummy = null;

/**
 * @returns {object} fish instance
 */
export function createFish(speciesId, timeUniform, opts = {}) {
  const built = buildSpeciesGeometry(speciesId);
  const def = built.def;
  const shape = built.shape;
  const tex = getSpeciesTextures(speciesId);
  const uniforms = makeFishUniforms(timeUniform, def.swim);

  const root = new THREE.Group();
  root.name = 'fish:' + speciesId;
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  root.scale.setScalar(def.length);

  // ---- body ---------------------------------------------------------------
  const bodyGeo = createBodyGeometry(shape, { segments: 160, rings: 60 });
  const bodyMat = createBodyMaterial(def, uniforms, tex.body);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  bodyGroup.add(body);

  // ---- unpaired fins ------------------------------------------------------
  const finMeshes = {};
  const addFin = (name, geo, style, extra = {}) => {
    const mat = createFinMaterial(def, uniforms, tex.fins[style]);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 2;
    mesh.castShadow = false;
    bodyGroup.add(mesh);
    finMeshes[name] = mesh;
    Object.assign(mesh.userData, extra);
    return mesh;
  };
  addFin('caudal', built.caudalGeo, def.caudal.style);
  for (const v of built.verticals) addFin(v.name, v.geo, v.style);

  // ---- paired fins (pivot groups so they can row) -------------------------
  const flaps = [];
  for (const p of built.paired) {
    const pivot = new THREE.Group();
    pivot.position.copy(p.pivot);
    const mat = createFinMaterial(def, uniforms, tex.fins[p.style]);
    const mesh = new THREE.Mesh(p.geo, mat);
    mesh.renderOrder = 2;
    pivot.add(mesh);
    bodyGroup.add(pivot);
    finMeshes[p.name] = mesh;
    const rest = p.name.startsWith('pectoral') ? def.pectoralRest ?? -0.2 : 0.0;
    const dihedral = p.name.startsWith('pectoral') ? def.pectoralDihedral ?? -0.45 : -0.12;
    pivot.rotation.y = p.side > 0 ? rest : -rest;
    pivot.rotation.z = p.side * dihedral;
    if (p.flap) {
      flaps.push({
        pivot, mesh, side: p.side,
        amp: p.flap.amp, rate: p.flap.rate,
        phase: Math.random() * Math.PI * 2,
        rest, dihedral,
        kind: 'pectoral',
      });
    } else {
      flaps.push({ pivot, mesh, side: p.side, amp: 0.08, rate: 0.6, phase: Math.random() * 6.28, rest, dihedral, kind: 'pelvic' });
    }
  }

  // ---- eyes ---------------------------------------------------------------
  const eyes = [];
  for (const e of def.eyes) {
    const at = shape.surface(e.t, e.elevation);
    const eyeTex = tex.eyes[e.iris + e.irisInner];
    const mat = createEyeMaterial(eyeTex);
    const geo = createEyeGeometry(e.radius);
    for (const side of [1, -1]) {
      const eye = new THREE.Mesh(geo, mat);
      eye.position.set(e.t - 0.5, at.y, side * at.z * 0.84);
      // SphereGeometry's texture centre faces +X, so rotate the pupil outward
      eye.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      eye.rotation.z = 0.08;
      bodyGroup.add(eye);
      eyes.push(eye);
      // soft eyelid rim hides the sphere/body intersection
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.19, 8, 24),
        createSkinMaterial(def.eyeRim || def.mouth.lip, { roughness: 0.5, clearcoat: 0.35 }),
      );
      rim.position.copy(eye.position);
      rim.position.z = side * at.z * 0.82;
      rim.scale.setScalar(e.radius * 1.06);
      rim.rotation.y = side > 0 ? 0 : Math.PI;
      bodyGroup.add(rim);
    }
  }

  // ---- mouth --------------------------------------------------------------
  const mouth = new THREE.Group();
  const m = def.mouth;
  mouth.position.set(-0.5 + 0.004, m.y, 0);
  mouth.rotation.y = Math.PI / 2;
  mouth.rotation.z = m.tilt;
  const lipMat = createSkinMaterial(m.lip, { roughness: 0.5, clearcoat: 0.3 });
  const lipGeo = new THREE.TorusGeometry(1, 0.34, 10, 24);
  const lipMesh = new THREE.Mesh(lipGeo, lipMat);
  lipMesh.scale.setScalar(m.radius);
  mouth.add(lipMesh);
  const cavityMat = createSkinMaterial(m.inside, { roughness: 0.75, side: THREE.DoubleSide });
  const cavity = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), cavityMat);
  cavity.scale.set(m.radius * 0.55, m.radius * 0.82, m.radius * 0.82);
  cavity.position.x = -m.radius * 0.35;
  mouth.add(cavity);
  if (def.id === 'puffer') {
    // fused teeth form a pale parrot-like beak
    const beak = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.16, 8, 18), createSkinMaterial('#efe6c8', { roughness: 0.42 }));
    beak.scale.setScalar(m.radius);
    beak.position.x = -m.radius * 0.16;
    mouth.add(beak);
  }
  bodyGroup.add(mouth);
  const mouthState = { open: m.open ?? 0.15 };

  // ---- species extras -----------------------------------------------------
  let spines = null;
  if (def.spines) {
    const list = sampleSpines(shape, def.spines);
    const geo = new THREE.ConeGeometry(1, 1, 5, 1);
    geo.translate(0, 0.5, 0); // pivot at the base
    const mat = createSkinMaterial('#cbbf9a', { roughness: 0.5, clearcoat: 0.2 });
    const inst = new THREE.InstancedMesh(geo, mat, list.length);
    inst.castShadow = false;
    inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    dummy = dummy || new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);
    const data = list.map((s) => {
      // rest pose: folded back along the body
      const back = new THREE.Vector3(1, 0, 0);
      const tangent = back.clone().sub(s.normal.clone().multiplyScalar(back.dot(s.normal)));
      if (tangent.lengthSq() < 1e-6) tangent.set(0.6, 0, 1);
      tangent.normalize().lerp(s.normal, 0.22).normalize();
      const erectDir = s.normal.clone().lerp(back, 0.12).normalize();
      return {
        pos: s.position.clone(),
        qRest: new THREE.Quaternion().setFromUnitVectors(up, tangent),
        qErect: new THREE.Quaternion().setFromUnitVectors(up, erectDir),
        radius: s.radius,
        length: s.length,
      };
    });
    bodyGroup.add(inst);
    spines = { mesh: inst, data, up, t: 0 };
    updateSpines(spines, 0);
  }

  if (def.scalpel) {
    const at = shape.surface(def.scalpel.t, def.scalpel.elevation);
    const mat = createSkinMaterial('#fbf8e8', { roughness: 0.35, clearcoat: 0.5 });
    const geo = new THREE.ConeGeometry(def.scalpel.size * 0.35, def.scalpel.size, 4, 1);
    for (const side of [1, -1]) {
      const s = new THREE.Mesh(geo, mat);
      s.position.set(def.scalpel.t - 0.5, at.y, side * at.z * 0.92);
      s.rotation.z = Math.PI / 2;
      s.rotation.y = side > 0 ? -0.5 : Math.PI + 0.5;
      bodyGroup.add(s);
    }
  }

  // ---- animation state ----------------------------------------------------
  const state = {
    flare: 0,          // 0 resting fins -> 1 fully fanned
    excite: 0,         // colour flashing
    inflate: 0,        // puffer
    speed: 0.4,
    turn: 0,
    flapScale: 1,
    time: 0,
  };

  function setTargets({ flare, excite, inflate, flapScale }) {
    if (flare !== undefined) state.flareTarget = flare;
    if (excite !== undefined) state.exciteTarget = excite;
    if (inflate !== undefined) state.inflateTarget = inflate;
    if (flapScale !== undefined) state.flapScaleTarget = flapScale;
  }
  state.flareTarget = 0.25;
  state.exciteTarget = 0;
  state.inflateTarget = 0;
  state.flapScaleTarget = 1;

  function update(dt, motion = {}) {
    state.time += dt;
    state.flare += (state.flareTarget - state.flare) * Math.min(1, dt * 5);
    state.excite += (state.exciteTarget - state.excite) * Math.min(1, dt * 3);
    state.inflate += (state.inflateTarget - state.inflate) * Math.min(1, dt * (state.inflateTarget > state.inflate ? 4.5 : 2.0));
    state.flapScale += (state.flapScaleTarget - state.flapScale) * Math.min(1, dt * 4);

    // swimming effort -> body wave amplitude & beat frequency
    const speedN = THREE.MathUtils.clamp(motion.speed ?? 0.4, 0, 1);
    const effort = 0.35 + 0.9 * speedN;
    uniforms.uAmp.value = def.swim.amp * effort * (1 - state.inflate * 0.75);
    uniforms.uFreq.value = def.swim.freq * (0.55 + 0.85 * speedN) * (1 - state.inflate * 0.6);
    uniforms.uFinRate.value = def.swim.finRate * (0.7 + 0.5 * speedN);
    uniforms.uFlare.value = state.flare;
    uniforms.uExcite.value = state.excite;

    // puffer inflation: swell laterally + vertically, shorten very slightly
    if (def.inflate) {
      const k = state.inflate;
      bodyGroup.scale.set(
        1 - (1 - def.inflate.scaleX) * k,
        1 + (def.inflate.scaleY - 1) * k,
        1 + (def.inflate.scaleZ - 1) * k,
      );
      if (spines) updateSpines(spines, k);
    } else {
      bodyGroup.scale.setScalar(1);
    }

    // mouth: opens for gulps / feeding / threat
    const mouthTarget = motion.mouthOpen ?? mouthState.open;
    mouthState.open += (mouthTarget - mouthState.open) * Math.min(1, dt * 8);
    const mo = mouthState.open;
    lipMesh.scale.set(m.radius * (1 + mo * 0.35), m.radius * (1 + mo * 0.2), m.radius * (1 + mo * 0.2));
    cavity.scale.set(m.radius * (0.55 + mo * 0.25), m.radius * (0.82 + mo * 0.15), m.radius * (0.82 + mo * 0.15));

    // pectoral / pelvic rowing
    for (const f of flaps) {
      const amp = (f.kind === 'pectoral' ? f.amp : f.amp * 0.5) * (0.35 + 0.85 * state.flapScale);
      const rate = f.rate * (0.6 + 0.7 * speedN) * (f.kind === 'pectoral' ? 1 : 0.4);
      const ph = state.time * rate * Math.PI * 2 + f.phase;
      const sweep = Math.sin(ph) * amp;
      // oar-like rowing: yaw the fin + a little dihedral
      f.pivot.rotation.y = (f.side > 0 ? f.rest : -f.rest) + f.side * sweep * 0.55;
      f.pivot.rotation.x = Math.sin(ph * 0.5 + 1.1) * amp * 0.12;
      f.pivot.rotation.z = f.side * (f.dihedral + Math.sin(ph) * amp * 0.12);
    }

    // eyes: tiny independent drift for life
    for (let i = 0; i < eyes.length; i++) {
      eyes[i].rotation.z = Math.sin(state.time * 0.7 + i) * 0.03;
    }
  }

  return {
    id: speciesId,
    def,
    root,
    bodyGroup,
    body,
    bodyMaterial: bodyMat,
    uniforms,
    fins: finMeshes,
    flaps,
    eyes,
    mouth,
    spines,
    state,
    setTargets,
    update,
    setMouthOpen: (v) => { mouthState.openTarget = v; },
  };
}

function updateSpines(spines, k) {
  const { mesh, data, up } = spines;
  const q = new THREE.Quaternion();
  const SLEEP = 0.55;
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    q.slerpQuaternions(d.qRest, d.qErect, k);
    dummy.position.copy(d.pos);
    dummy.quaternion.copy(q);
    const len = d.length * (SLEEP + (1 - SLEEP) * (0.2 + 0.8 * k));
    const rad = d.radius * (0.7 + 0.5 * k);
    dummy.scale.set(rad, len, rad);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
}
