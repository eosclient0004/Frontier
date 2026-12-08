// Shared atmosphere configuration + fog colour derivation.

import * as THREE from 'three';

export const WORLD = {
  radius: 96, // cavern floor radius
  ceilingY: 58, // mean height of the water surface overhead
  waterDepth: 34, // mean thickness of the water slab above the cavern
  ceilingAmp: 7.5,
  floorY: -26,
};

// Palette tuned for "air below, sea above": cyan light pours down,
// the deep reads teal-black with violet shadows.
export const PALETTE = {
  waterDeep: new THREE.Color(0x041820),
  waterLit: new THREE.Color(0x2fb9c8),
  air: new THREE.Color(0x0a3038),
  fog: new THREE.Color(0x0b3a42),
  sand: new THREE.Color(0x2b3d3a),
  rock: new THREE.Color(0x1d2c30),
  kelp: new THREE.Color(0x2a4a30),
  sun: new THREE.Color(0xbdf6ee),
};

export const FOG = {
  // teal haze; kept light so the cavern reads deep rather than murky, and the
  // far rim still dissolves into the water above
  color: new THREE.Color(0x082a33),
  density: 0.0058,
};

export function applyFog(scene) {
  scene.fog = new THREE.FogExp2(FOG.color.getHex(), FOG.density);
  return scene.fog;
}
