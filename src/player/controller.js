// First-person "drift" controller: weightless but damped, with a soft bob,
// floor/surface repulsion, and an optional free-look mode.

import * as THREE from 'three';
import { clamp, damp } from '../lib/math.js';
import { WORLD } from '../world/env.js';

export class DriftController {
  constructor(camera, domElement, terrainHeight) {
    this.camera = camera;
    this.dom = domElement;
    this.terrainHeight = terrainHeight;

    this.yaw = Math.PI * 0.13;
    this.pitch = 0.05;
    this.velocity = new THREE.Vector3();
    this.position = new THREE.Vector3(6, 9, 30);

    this.keys = new Set();
    this.sensitivity = 0.0024;
    this.speed = 13.0;
    this.vertSpeed = 8.5;
    this.damping = 3.4;
    this.enabled = true;
    this.rolling = 0;
    this.bobPhase = Math.random() * 10;

    this.dragging = false;
    this.lastX = 0;
    this.lastY = 0;
    this._moved = 0;

    this._onKeyDown = (e) => {
      if (e.code === 'Tab') e.preventDefault();
      if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      this.keys.add(e.code);
    };
    this._onKeyUp = (e) => this.keys.delete(e.code);
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', () => this.keys.clear());

    this._onPointerDown = (e) => {
      if (!this.enabled) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      this.dragging = true;
      this._moved = 0;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      try { domElement.setPointerCapture?.(e.pointerId); } catch (_) {}
      domElement.style.cursor = 'grabbing';
    };
    this._onPointerUp = (e) => {
      if (this.dragging && this._moved < 5 && e.button === 0) {
        this.onTap?.();
      }
      this.dragging = false;
      domElement.style.cursor = 'crosshair';
    };
    this._onPointerMove = (e) => {
      if (!this.enabled) return;
      if (this.dragging) {
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this._moved += Math.abs(dx) + Math.abs(dy);
        this.yaw -= dx * this.sensitivity * 1.5;
        this.pitch -= dy * this.sensitivity * 1.5;
        this.pitch = clamp(this.pitch, -1.45, 1.45);
      } else {
        // gentle look-around when the cursor sits near the screen edges
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        const edge = Math.max(0, Math.abs(nx) - 0.68) + Math.max(0, Math.abs(ny) - 0.68);
        if (edge > 0) {
          this.yaw -= nx * edge * 0.011;
          this.pitch -= ny * edge * 0.007;
          this.pitch = clamp(this.pitch, -1.45, 1.45);
        }
      }
    };
    domElement.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('pointermove', this._onPointerMove);
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointermove', this._onPointerMove);
  }

  update(dt, t) {
    if (!this.enabled) return;
    const keys = this.keys;
    const sinY = Math.sin(this.yaw), cosY = Math.cos(this.yaw);
    const fwd = new THREE.Vector3(-sinY, 0, -cosY);
    const right = new THREE.Vector3(cosY, 0, -sinY);

    const accel = new THREE.Vector3();
    if (keys.has('KeyW') || keys.has('ArrowUp')) accel.add(fwd);
    if (keys.has('KeyS') || keys.has('ArrowDown')) accel.sub(fwd);
    if (keys.has('KeyD') || keys.has('ArrowRight')) accel.add(right);
    if (keys.has('KeyA') || keys.has('ArrowLeft')) accel.sub(right);
    if (keys.has('Space') || keys.has('KeyR')) accel.y += 1;
    if (keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyQ')) accel.y -= 1;

    const boosting = keys.has('KeyE');
    const speedMul = boosting ? 2.1 : 1.0;
    if (accel.lengthSq() > 0) accel.normalize();

    this.velocity.x += accel.x * this.speed * speedMul * dt * 4.2;
    this.velocity.z += accel.z * this.speed * speedMul * dt * 4.2;
    this.velocity.y += accel.y * this.vertSpeed * speedMul * dt * 4.2;

    // drag (air cavern: not water, but still viscous)
    this.velocity.multiplyScalar(Math.exp(-this.damping * dt));

    // slow updraft from the vents below
    this.velocity.y += (0.75 + Math.sin(t * 0.23) * 0.3) * dt;

    this.position.addScaledVector(this.velocity, dt);

    // ---- collisions -------------------------------------------------------
    const floor = this.terrainHeight(this.position.x, this.position.z);
    const minY = floor + 1.5;
    if (this.position.y < minY) {
      this.position.y = damp(this.position.y, minY, 14, dt);
      this.velocity.y = Math.max(0, this.velocity.y);
      this.velocity.x *= Math.exp(-dt * 2.0);
      this.velocity.z *= Math.exp(-dt * 2.0);
    }
    const ceiling = WORLD.ceilingY - 2.6;
    if (this.position.y > ceiling) {
      this.position.y = damp(this.position.y, ceiling, 12, dt);
      this.velocity.y = Math.min(0, this.velocity.y);
    }
    const r = Math.hypot(this.position.x, this.position.z);
    const maxR = WORLD.radius * 0.97;
    if (r > maxR) {
      this.position.x *= maxR / r;
      this.position.z *= maxR / r;
      this.velocity.x *= 0.15;
      this.velocity.z *= 0.15;
    }

    // ---- camera -----------------------------------------------------------
    const speedNow = this.velocity.length();
    const strafe = this.velocity.dot(right);
    this.rolling = damp(this.rolling, clamp(-strafe * 0.0055, -0.045, 0.045), 4, dt);
    this.bobPhase += dt * (0.7 + speedNow * 0.1);

    this.camera.position.copy(this.position);
    this.camera.position.y += Math.sin(this.bobPhase) * 0.075;
    this.camera.position.x += Math.cos(this.bobPhase * 0.7) * 0.04;

    this.camera.quaternion.setFromEuler(new THREE.Euler(this.pitch, this.yaw, this.rolling, 'YXZ'));
    const swayQ = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(
        Math.sin(this.bobPhase * 0.8) * 0.0035,
        Math.sin(this.bobPhase * 0.5) * 0.0025,
        Math.sin(this.bobPhase * 0.63) * 0.005,
        'YXZ'
      )
    );
    this.camera.quaternion.multiply(swayQ);
  }
}

/** Spline camera path for the cinematic fly-through. */
export class CinemaCam {
  constructor(camera) {
    this.camera = camera;
    this.active = false;
    this.t = 0;
    this.speed = 0.011;
    this.curve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-52, 34, 56),
        new THREE.Vector3(-24, 22, 46),
        new THREE.Vector3(-8, 12, 30),
        new THREE.Vector3(8, 15, 22),
        new THREE.Vector3(26, 17, 6),
        new THREE.Vector3(38, 11, -16),
        new THREE.Vector3(16, 5, -36),
        new THREE.Vector3(-16, 8, -32),
        new THREE.Vector3(-42, 16, -8),
        new THREE.Vector3(-46, 24, 22),
      ],
      true,
      'catmullrom',
      0.35
    );
    this.lookCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-28, 8, 28),
        new THREE.Vector3(-6, 6, 24),
        new THREE.Vector3(14, 9, 10),
        new THREE.Vector3(30, 3, -6),
        new THREE.Vector3(34, 1, -22),
        new THREE.Vector3(6, 3, -30),
        new THREE.Vector3(-22, 5, -20),
        new THREE.Vector3(-36, 6, 0),
        new THREE.Vector3(-32, 13, 18),
        new THREE.Vector3(-28, 18, 30),
      ],
      true,
      'catmullrom',
      0.35
    );
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
  }
  update(dt, t) {
    if (!this.active) return;
    this.t = (this.t + dt * this.speed) % 1;
    this.curve.getPointAt(this.t, this.pos);
    this.lookCurve.getPointAt(this.t, this.look);
    this.camera.position.lerp(this.pos, 1 - Math.exp(-dt * 2.4));
    this.camera.lookAt(this.look);
    this.camera.rotateZ(Math.sin(t * 0.15) * 0.02);
  }
}
