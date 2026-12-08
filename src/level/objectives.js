// Level logic: gentle objectives, the wet-ceiling "touch the sea" payoff, and
// the oxygen tether readout. Kept intentionally quiet — this level is about
// drifting, not fighting.

import * as THREE from 'three';
import { clamp, damp } from '../lib/math.js';
import { WORLD } from '../world/env.js';

export class Objectives {
  constructor({ camera, altar, onEvent }) {
    this.camera = camera;
    this.altar = altar;
    this.onEvent = onEvent || (() => {});
    this.touched = false;
    this.altarVisited = false;
    this.eelSeen = false;
    this.oxygen = 100;
    this.breathPhase = Math.random() * 10;
    this.last = new THREE.Vector3();
    this.pressure = 0;
    this.shockwave = null;
    this.t = 0;
  }

  setShockwave(mesh) {
    this.shockwave = mesh;
  }

  update(dt, t, eel) {
    this.t = t;
    const cam = this.camera;

    // ---- oxygen tether: drifts down slowly, recovers near the vents and
    // near the shipwreck's lamp (a plausible "warm pocket")
    let recovery = 0.35;
    if (this.altar && cam.position.y > WORLD.ceilingY - 26) recovery += 1.4;
    this.oxygen = clamp(this.oxygen - dt * 0.85 + dt * recovery, 0, 100);

    // ---- touch the sea (the whole point of the level)
    if (!this.touched && cam.position.y > WORLD.ceilingY - 5.5) {
      this.touched = true;
      this.onEvent('touched');
      this.breachAt = cam.position.clone();
      this.breachT = t;
    }

    // ---- altar survey: get within 18 m of the altar tip
    if (!this.altarVisited && this.altar) {
      const d = cam.position.distanceTo(this.altar.tipPos);
      if (d < 22) {
        this.altarVisited = true;
        this.onEvent('altar');
      }
    }

    // ---- eel proximity
    if (!this.eelSeen && eel) {
      const d = cam.position.distanceTo(eel.state.spine[0]);
      if (d < 15) {
        this.eelSeen = true;
        this.onEvent('eel');
      }
    }

    // ---- shockwave ring when the sea is touched
    if (this.shockwave) {
      const age = t - (this.breachT ?? -99);
      if (this.touched && age < 3.2) {
        const k = age / 3.2;
        this.shockwave.visible = true;
        this.shockwave.position.copy(this.breachAt || this.camera.position);
        this.shockwave.scale.setScalar(2 + k * 62);
        this.shockwave.material.uniforms.uFade.value = Math.pow(1 - k, 1.8);
      } else {
        this.shockwave.visible = false;
      }
    }

    // ---- pressure reading (flavour, based on depth below the sheet)
    const depth = Math.max(0, WORLD.ceilingY - cam.position.y);
    this.pressure = 1013 + depth * 2.1;
  }

  get progress() {
    return [this.altarVisited, this.eelSeen, this.touched].filter(Boolean).length;
  }
}
