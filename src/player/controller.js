// First-person "drift" controller: weightless but damped, with a soft bob,
// floor/surface repulsion, and a free-fly cinematic mode.

import * as THREE from 'three';
import { clamp, damp } from '../lib/math.js';
import { WORLD } from '../world/env.js';

export class DriftController {
  constructor(camera, domElement, terrainHeight) {
    this.camera = camera;
    this.dom = domElement;
    this.terrainHeight = terrainHeight;

    this.yaw = Math.PI * 0.15;
    this.pitch = -0.05;
    this.velocity = new THREE.Vector3();
    this.position = new THREE.Vector3(4, 4, 34);

    this.keys = new Set();
    this.sensitivity = 0.0022;
    this.speed = 13.0;
    this.vertSpeed = 8.0;
    this.damping = 3.2;
    this.enabled = true;
    this.rolling = 0;
    this.bobPhase = Math.random() * 10;

    this.dragging = false;
    this.pointerLocked = false;
    this.lastX = 0;
    this.lastY = 0;

    this._onKeyDown = (e) => {
      if (e.code === 'Tab') e.preventDefault();
      this.keys.add(e.code);
    };
    this._onKeyUp = (e) => this.keys.delete(e.code);
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);

    this._onPointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button === 0) {
        this.dragging = true;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        domElement.setPointerCapture?.(e.pointerId);
        domElement.style.cursor = 'grabbing';
      }
    };
    this._onPointerUp = (e) => {
      this.dragging = false;
      domElement.style.cursor = 'crosshair';
    };
    this._onPointerMove = (e) => {
      if (!this.enabled) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      if (this.dragging) {
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.yaw -= dx * this.sensitivity * 1.6;
        this.pitch -= dy * this.sensitivity * 1.6;
      } else if (document.pointerLockElement === this.dom) {
        this.yaw -= e.movementX * this.sensitivity;
        this.pitch -= e.movementY * this.sensitivity;
      } else {
        // gentle look-around when the cursor moves near screen edges
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        const edge = Math.max(0, Math.abs(nx) - 0.62) + Math.max(0, Math.abs(ny) - 0.62);
        if (edge > 0) {
          this.yaw -= nx * edge * 0.012;
          this.pitch -= ny * edge * 0.008;
        }
      }
      this.pitch = clamp(this.pitch, -1.48, 1.48);
    };
    domElement.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('pointermove', this._onPointerMove);
    domElement.addEventListener('dblclick', () => {
      this.dom.requestPointerLock?.();
    });
    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === this.dom;
    });
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
  }

  update(dt, t) {
    if (!this.enabled) return;
    const keys = this.keys;
    const fwd = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    const accel = new THREE.Vector3();
    if (keys.has('KeyW') || keys.has('ArrowUp')) accel.add(fwd);
    if (keys.has('KeyS') || keys.has('ArrowDown')) accel.sub(fwd);
    if (keys.has('KeyD') || keys.has('ArrowRight')) accel.add(right);
    if (keys.has('KeyA') || keys.has('ArrowLeft')) accel.sub(right);
    if (keys.has('Space')) accel.y += 1;
    if (keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyC')) accel.y -= 1;

    if (accel.lengthSq() > 0) accel.normalize();

    const boost = keys.has('KeyE') ? 1.0 : 1.0;
    this.velocity.x += accel.x * this.speed * dt * 4.0;
    this.velocity.z += accel.z * this.speed * dt * 4.0;
    this.velocity.y += accel.y * this.vertSpeed * dt * 4.0;

    // drag
    const drag = Math.exp(-this.damping * dt);
    this.velocity.multiplyScalar(drag);

    // gentle "water nowhere below" buoyancy: the air cavern has a slow updraft
    this.velocity.y += (0.9 + Math.sin(t * 0.23) * 0.35) * dt;

    this.position.addScaledVector(this.velocity, dt);

    // ---- collisions / repulsion ---------------------------------------------
    const floor = this.terrainHeight(this.position.x, this.position.z);
    const minY = floor + 1.4;
    if (this.position.y < minY) {
      this.position.y = damp(this.position.y, minY, 12, dt);
      this.velocity.y = Math.max(0, this.velocity.y);
      // slide on slopes a touch
      this.velocity.x *= Math.exp(-dt * 1.5);
      this.velocity.z *= Math.exp(-dt * 1.5);
    }
    const ceiling = WORLD.ceilingY - 3.0;
    if (this.position.y > ceiling) {
      this.position.y = damp(this.position.y, ceiling, 10, dt);
      this.velocity.y = Math.min(0, this.velocity.y);
    }
    const r = Math.hypot(this.position.x, this.position.z);
    const maxR = WORLD.radius * 0.97;
    if (r > maxR) {
      this.position.x *= maxR / r;
      this.position.z *= maxR / r;
      this.velocity.x *= 0.2;
      this.velocity.z *= 0.2;
    }

    // ---- camera -------------------------------------------------------------
    const speedNow = this.velocity.length();
    // roll into strafing
    const strafe = this.velocity.dot(right);
    this.rolling = damp(this.rolling, clamp(-strafe * 0.006, -0.05, 0.05), 4, dt);
    // slow bob from breathing + current
    this.bobPhase += dt * (0.6 + speedNow * 0.12);

    this.camera.position.copy(this.position);
    this.camera.position.y += Math.sin(this.bobPhase) * 0.09;
    this.camera.position.x += Math.cos(this.bobPhase * 0.7) * 0.05;

    const euler = new THREE.Euler(this.pitch, this.yaw, this.rolling, 'YXZ');
    this.camera.quaternion.setFromEuler(euler);
    // subtle sway of the horizon, like floating
    const swayQ = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(
        Math.sin(this.bobPhase * 0.8) * 0.004,
        Math.sin(this.bobPhase * 0.5) * 0.003,
        Math.sin(this.bobPhase * 0.63) * 0.006,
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
    this.speed = 0.012;
    this.curve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-52, 30, 54),
        new THREE.Vector3(-20, 20, 44),
        new THREE.Vector3(-6, 10, 30),
        new THREE.Vector3(10, 14, 20),
        new THREE.Vector3(26, 16, 6),
        new THREE.Vector3(38, 10, -16),
        new THREE.Vector3(14, 4, -34),
        new THREE.Vector3(-18, 7, -30),
        new THREE.Vector3(-40, 14, -8),
        new THREE.Vector3(-44, 22, 20),
      ],
      true,
      'catmullrom',
      0.35
    );
    this.lookCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-30, 6, 30),
        new THREE.Vector3(-8, 6, 26),
        new THREE.Vector3(14, 8, 10),
        new THREE.Vector3(30, 2, -6),
        new THREE.Vector3(36, 0, -22),
        new THREE.Vector3(6, 2, -30),
        new THREE.Vector3(-24, 4, -20),
        new THREE.Vector3(-38, 6, 0),
        new THREE.Vector3(-34, 12, 18),
        new THREE.Vector3(-30, 16, 30),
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
    // slight roll
    this.camera.rotateZ(Math.sin(t * 0.15) * 0.02);
  }
}
