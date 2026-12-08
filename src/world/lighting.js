// Cinematic lighting rig: a cold key from the water above, a warm wreck lamp,
// and a moving "sun beam" accent that keeps the composition alive.

import * as THREE from 'three';
import { WORLD } from './env.js';

export function buildLighting(scene) {
  const group = new THREE.Group();

  scene.add(new THREE.HemisphereLight(0x3e8a94, 0x081418, 0.55));
  const ambient = new THREE.AmbientLight(0x0b2a30, 0.75);
  scene.add(ambient);

  // key: the water sheet above is a giant area light. Simulate with a strong
  // down-facing directional + a spot to get shimmering falloff.
  const key = new THREE.DirectionalLight(0xa8f2ea, 1.55);
  key.position.set(24, 90, 14);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  const sc = key.shadow.camera;
  sc.left = -80; sc.right = 80; sc.top = 80; sc.bottom = -80; sc.near = 10; sc.far = 260;
  key.shadow.bias = -0.0009;
  key.shadow.normalBias = 0.6;
  scene.add(key);
  scene.add(key.target);

  const spot = new THREE.SpotLight(0x7fe6ff, 900, 190, Math.PI * 0.26, 0.85, 1.4);
  spot.position.set(-10, 62, 6);
  spot.target.position.set(10, -16, -6);
  spot.castShadow = false;
  scene.add(spot, spot.target);

  // a warm counterpoint from below (vents, wreck, plankton)
  const fill = new THREE.PointLight(0x1f6f7a, 26, 120, 1.6);
  fill.position.set(0, -8, 20);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0x2f6f88, 0.65);
  rim.position.set(-40, 28, -50);
  scene.add(rim);

  function update(t, camera) {
    // very slow drift of the key so caustics visibly migrate across the floor
    key.position.set(Math.sin(t * 0.05) * 30 + 18, 96, Math.cos(t * 0.04) * 24 + 10);
    // spot follows the camera a bit, like a shaft catching suspended dust
    spot.position.x = -10 + Math.sin(t * 0.09) * 26;
    spot.position.z = 6 + Math.cos(t * 0.07) * 20;
    spot.intensity = 760 + Math.sin(t * 0.6) * 90 + Math.sin(t * 2.1) * 40;
  }

  return { group, update, key, spot, ambient };
}
