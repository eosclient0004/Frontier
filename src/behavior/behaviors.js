// ---------------------------------------------------------------------------
// behaviors.js — per-species behaviour simulation.
//
// Each fish is an agent with a smooth steering body and a small state machine
// modelled on field observations:
//   clownfish : anemone-bound hovering, wiggle, short darts, territorial charge
//   yellow tang: reef patrolling, pause-and-graze, fin flare, tail-flick dashes
//   betta     : slow surface cruise, long-fin flow, gill-flare display, surface gulp
//   puffer    : slow sculling prowl, curious approach, startle inflation, sand blowing
//   mahi      : fast pelagic cruising, banking turns, burst hunting runs
// ---------------------------------------------------------------------------
import * as THREE from 'three';

const FISH_FORWARD = new THREE.Vector3(-1, 0, 0);
const UP = new THREE.Vector3(0, 1, 0);
const tmpV = new THREE.Vector3();
const tmpQ = new THREE.Quaternion();

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

export const SPECIES_TUNING = {
  clownfish: {
    cruise: 0.55, max: 1.5, accel: 2.6, turn: 3.4, bank: 0.7,
    roam: { r: 1.5, y: 1.35 }, baseFlare: 0.3, flap: 1.35,
    idleTime: [1.2, 3.4], colorExcite: 0.1,
  },
  yellowTang: {
    cruise: 0.75, max: 2.0, accel: 2.4, turn: 2.8, bank: 0.55,
    roam: { r: 5.4, y: 3.1 }, baseFlare: 0.35, flap: 1.0,
    idleTime: [1.4, 3.6], colorExcite: 0.15,
  },
  betta: {
    cruise: 0.4, max: 0.95, accel: 1.1, turn: 1.7, bank: 0.28,
    roam: { r: 3.4, y: 2.1 }, baseFlare: 0.55, flap: 0.55,
    idleTime: [2.0, 5.0], colorExcite: 0.35,
  },
  puffer: {
    cruise: 0.5, max: 1.2, accel: 1.3, turn: 2.1, bank: 0.3,
    roam: { r: 3.0, y: 1.1 }, baseFlare: 0.15, flap: 1.55,
    idleTime: [2.2, 4.8], colorExcite: 0.12,
  },
  mahi: {
    cruise: 2.2, max: 5.2, accel: 5.5, turn: 1.35, bank: 1.1,
    roam: { r: 8.5, y: 5.2 }, baseFlare: 0.12, flap: 0.8,
    idleTime: [2.5, 6.0], colorExcite: 0.3,
  },
};

export class FishAgent {
  constructor(fish, ctx) {
    this.fish = fish;
    this.id = fish.id;
    this.def = fish.def;
    this.tuning = SPECIES_TUNING[this.id];
    this.obj = fish.root;
    this.pos = new THREE.Vector3(0, 1, 0);
    this.forward = new THREE.Vector3(-1, 0, 0);
    this.roll = 0;
    this.speed = this.tuning.cruise * 0.5;
    this.state = 'cruise';
    this.stateTime = 0;
    this.time = Math.random() * 100;
    this.target = new THREE.Vector3();
    this.targetSpeed = this.tuning.cruise * 0.5;
    this.flare = this.tuning.baseFlare;
    this.flareTarget = this.tuning.baseFlare;
    this.excite = 0;
    this.exciteTarget = 0;
    this.inflate = 0;
    this.inflateTarget = 0;
    this.flapScale = 1;
    this.flapTarget = 1;
    this.mouthOpen = undefined;
    this.bobPhase = Math.random() * 6.28;
    this.home = new THREE.Vector3(0, 1, 0);
    this.anchor = null;
    this.selected = false;
    this.stageAngle = Math.random() * Math.PI * 2;
    this.threatPos = new THREE.Vector3();
    this.threatTimer = 0;
    this.wanderPhase = Math.random() * 6.28;
    this.nextGulp = 10 + Math.random() * 10;
    this.nextDisplay = 14 + Math.random() * 12;
    this.lastTurn = 0;
    this.init(ctx);
  }

  init(ctx) {
    const b = ctx.bounds;
    const ox = rand(-2, 2), oz = rand(-2, 2);
    if (this.id === 'clownfish') {
      this.home.copy(ctx.anemone.position).add(new THREE.Vector3(0, 1.25, 0));
      this.pos.copy(this.home).add(new THREE.Vector3(rand(-0.8, 0.8), rand(-0.3, 0.5), rand(-0.8, 0.8)));
    } else if (this.id === 'yellowTang') {
      this.home.set(-3.4, b.minY + 2.4, 1.5);
      this.pos.copy(this.home).add(new THREE.Vector3(rand(-2, 2), rand(-0.6, 0.8), rand(-2, 2)));
    } else if (this.id === 'betta') {
      this.home.set(1.5, 4.6, 1.2);
      this.pos.copy(this.home).add(new THREE.Vector3(rand(-1.5, 1.5), rand(-0.3, 0.5), rand(-1.5, 1.5)));
    } else if (this.id === 'puffer') {
      this.home.set(2.2, b.minY + 1.0, -1.5);
      this.pos.copy(this.home).add(new THREE.Vector3(rand(-1.5, 1.5), rand(-0.2, 0.4), rand(-1.2, 1.2)));
    } else {
      this.home.set(0, 3.4, 0);
      this.pos.copy(this.home).add(new THREE.Vector3(rand(-4, 4), rand(-0.8, 1.2), rand(-4, 4)));
    }
    this.target.copy(this.pos);
    this.obj.position.copy(this.pos);
    this.pickTarget(ctx, true);
  }

  setState(name) {
    this.state = name;
    this.stateTime = 0;
  }

  pickTarget(ctx, instant = false) {
    const b = ctx.bounds;
    const t = this.tuning;
    let p;
    if (this.id === 'clownfish') {
      const a = Math.random() * Math.PI * 2;
      const r = Math.pow(Math.random(), 0.7) * t.roam.r;
      p = this.home.clone().add(new THREE.Vector3(Math.cos(a) * r, rand(-0.45, 0.7), Math.sin(a) * r));
    } else if (this.id === 'yellowTang') {
      // patrol around the reef, sometimes grazing close to a rock
      if (Math.random() < 0.3 && ctx.ocean.rocks.length) {
        const rock = pick(ctx.ocean.rocks);
        p = rock.position.clone().add(new THREE.Vector3(rand(-2.2, 2.2), rand(0.6, 1.6), rand(-2.2, 2.2)));
      } else {
        p = new THREE.Vector3(rand(-6.5, 5.5), b.minY + rand(0.9, 3.2), rand(-4.5, 4.8));
      }
    } else if (this.id === 'betta') {
      p = new THREE.Vector3(rand(-3.2, 4.2), rand(3.4, 5.4), rand(-2.4, 3.2));
    } else if (this.id === 'puffer') {
      p = new THREE.Vector3(rand(-4.2, 5.2), b.minY + rand(0.7, 2.0), rand(-4.2, 3.4));
    } else {
      const a = Math.random() * Math.PI * 2;
      const r = rand(3.5, 8.5);
      p = new THREE.Vector3(Math.cos(a) * r, rand(1.8, 6.0), Math.sin(a) * r * 0.8);
    }
    p.x = THREE.MathUtils.clamp(p.x, b.minX + 0.8, b.maxX - 0.8);
    p.y = THREE.MathUtils.clamp(p.y, b.minY + 0.55, b.maxY - 0.4);
    p.z = THREE.MathUtils.clamp(p.z, b.minZ + 0.8, b.maxZ - 0.8);
    this.target.copy(p);
    if (instant) this.forward.copy(p).sub(this.pos).normalize();
  }

  trigger(ctx, action = 'signature') {
    this.setState(this.selected ? 'exhibitStartle' : 'react');
    if (this.id === 'clownfish') {
      this.threatPos.copy(ctx.threat ?? this.pos);
      this.setState('charge');
      this.flareTarget = 0.85;
      this.exciteTarget = 0.5;
    } else if (this.id === 'yellowTang') {
      this.setState('flare');
      this.flareTarget = 1.25;
      this.exciteTarget = 0.6;
      this.flapTarget = 0.6;
    } else if (this.id === 'betta') {
      this.setState('display');
      this.flareTarget = 1.45;
      this.exciteTarget = 1.0;
      this.flapTarget = 0.25;
    } else if (this.id === 'puffer') {
      this.setState('inflate');
      this.inflateTarget = 1;
      this.exciteTarget = 0.2;
      this.flapTarget = 2.2;
    } else {
      this.setState('burst');
      this.targetSpeed = this.tuning.max;
      this.exciteTarget = 1.0;
      // aim across the tank for a straight hunting run
      this.target.set(
        THREE.MathUtils.clamp(this.pos.x + rand(-10, 10), ctx.bounds.minX + 2, ctx.bounds.maxX - 2),
        THREE.MathUtils.clamp(this.pos.y + rand(-1.4, 1.6), ctx.bounds.minY + 1, ctx.bounds.maxY - 1),
        THREE.MathUtils.clamp(this.pos.z + rand(-8, 8), ctx.bounds.minZ + 2, ctx.bounds.maxZ - 2),
      );
    }
  }

  update(dt, ctx) {
    this.time += dt;
    this.stateTime += dt;
    this.behave(dt, ctx);
    this.steer(dt, ctx);
    this.pose(dt, ctx);
  }

  // ---- steering -----------------------------------------------------------
  steer(dt, ctx) {
    const t = this.tuning;
    const b = ctx.bounds;

    // desired direction with a little vertical wander
    const desired = tmpV.copy(this.target).sub(this.pos);
    const dist = desired.length();
    if (dist > 1e-4) desired.normalize();

    // wall avoidance: bend the target back inside the tank
    const margin = 1.2;
    if (this.pos.x < b.minX + margin) desired.x += (b.minX + margin - this.pos.x) * 0.7;
    if (this.pos.x > b.maxX - margin) desired.x -= (this.pos.x - (b.maxX - margin)) * 0.7;
    if (this.pos.z < b.minZ + margin) desired.z += (b.minZ + margin - this.pos.z) * 0.7;
    if (this.pos.z > b.maxZ - margin) desired.z -= (this.pos.z - (b.maxZ - margin)) * 0.7;
    if (this.pos.y < b.minY + 0.35) desired.y += 0.5;
    if (this.pos.y > b.maxY - 0.25) desired.y -= 0.4;

    // vertical separation from other fish (no collisions in a shared tank)
    for (const other of ctx.agents) {
      if (other === this) continue;
      const d = tmpV.copy(this.pos).sub(other.pos);
      const minD = (this.def.length + other.def.length) * 0.55;
      const len = d.length();
      if (len < minD && len > 1e-3) {
        d.divideScalar(len);
        desired.addScaledVector(d, (1 - len / minD) * 1.4);
      }
    }
    desired.normalize();

    // turn towards the desired direction at a species-specific rate
    const before = this.forward.clone();
    const slerpAmt = Math.min(1, t.turn * dt * (this.speed > t.cruise ? 0.75 : 1.0));
    this.forward.lerp(desired, slerpAmt).normalize();
    if (!isFinite(this.forward.x)) this.forward.set(-1, 0, 0);

    // bank into the turn
    const turn = Math.atan2(before.z, before.x) - Math.atan2(this.forward.z, this.forward.x);
    let turnWrapped = Math.atan2(Math.sin(turn), Math.cos(turn));
    this.lastTurn += (turnWrapped / Math.max(dt, 0.001) - this.lastTurn) * Math.min(1, dt * 4);
    const targetRoll = THREE.MathUtils.clamp(this.lastTurn * t.bank * 0.35, -0.9, 0.9);

    // speed control
    const arrive = THREE.MathUtils.clamp(dist / 1.6, 0, 1);
    const want = this.targetSpeed * (0.25 + 0.75 * arrive);
    const diff = want - this.speed;
    this.speed += THREE.MathUtils.clamp(diff, -t.accel * dt, t.accel * dt);

    // integrate
    this.pos.addScaledVector(this.forward, this.speed * dt);

    // hard clamp (safety)
    this.pos.x = THREE.MathUtils.clamp(this.pos.x, b.minX + 0.3, b.maxX - 0.3);
    this.pos.y = THREE.MathUtils.clamp(this.pos.y, b.minY, b.maxY);
    this.pos.z = THREE.MathUtils.clamp(this.pos.z, b.minZ + 0.3, b.maxZ - 0.3);

    this.roll += (targetRoll - this.roll) * Math.min(1, dt * 3.2);
  }

  // ---- orientation + visual state ----------------------------------------
  pose(dt, ctx) {
    const bobFreq = this.id === 'puffer' ? 0.9 : this.id === 'mahi' ? 0.5 : 1.3;
    const bobAmp = this.id === 'mahi' ? 0.02 : 0.045;
    this.bobPhase += dt * bobFreq * Math.PI * 2;
    const bob = Math.sin(this.bobPhase) * bobAmp;

    this.obj.position.set(this.pos.x, this.pos.y + bob, this.pos.z);
    // smooth the visual rotation towards the simulated heading
    tmpQ.setFromUnitVectors(FISH_FORWARD, this.forward);
    if (!this._q) this._q = tmpQ.clone();
    this._q.slerp(tmpQ, Math.min(1, dt * 9));
    // banking applies around the body's long axis (local X)
    const bankQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), this.roll);
    this.obj.quaternion.copy(this._q).multiply(bankQ);

    // smooth visual parameters
    const k = (rate) => Math.min(1, dt * rate);
    this.flare += (this.flareTarget - this.flare) * k(4.5);
    this.excite += (this.exciteTarget - this.excite) * k(2.5);
    this.inflate += (this.inflateTarget - this.inflate) * k(this.inflateTarget > this.inflate ? 4.0 : 1.8);
    this.flapScale += (this.flapTarget - this.flapScale) * k(3.5);

    const speedN = THREE.MathUtils.clamp(this.speed / this.tuning.cruise, 0, 1.6) / 1.6;
    this.fish.setTargets({
      flare: this.flare,
      excite: this.excite,
      inflate: this.inflate,
      flapScale: this.flapScale,
    });
    this.fish.update(dt, { speed: speedN, mouthOpen: this.mouthOpen });

    // subtle "head yaw" against the tail beat for large turns
    this.fish.uniforms.uBodyYaw.value = THREE.MathUtils.clamp(this.lastTurn * 0.05, -0.3, 0.3);
  }

  // ---- behaviour ---------------------------------------------------------
  behave(dt, ctx) {
    const t = this.tuning;
    const toTarget = tmpV.copy(this.target).sub(this.pos);
    const dist = toTarget.length();

    // decay any startle / threat
    if (this.threatTimer > 0) this.threatTimer -= dt;

    switch (this.id) {
      case 'clownfish': return this.clownfish(dt, ctx, dist);
      case 'yellowTang': return this.tang(dt, ctx, dist);
      case 'betta': return this.betta(dt, ctx, dist);
      case 'puffer': return this.puffer(dt, ctx, dist);
      case 'mahi': return this.mahi(dt, ctx, dist);
    }
  }

  // --- Amphiprion ocellaris ------------------------------------------------
  clownfish(dt, ctx, dist) {
    const t = this.tuning;
    this.targetSpeed = t.cruise;

    // hover with a continuous wiggle; pectorals do most of the work
    this.flapTarget = this.state === 'dart' || this.state === 'charge' ? 1.5 : 1.45;
    this.flareTarget = t.baseFlare;
    this.mouthOpen = undefined;

    if (this.state === 'hover' || this.state === 'idle') {
      this.exciteTarget = 0.08;
      if (dist < 0.55 || this.stateTime > rand(1.6, 3.4)) {
        // short dart out from the anemone and back
        if (Math.random() < 0.33) {
          this.setState('dart');
          const out = this.home.clone().add(new THREE.Vector3(rand(-2.4, 2.4), rand(-0.4, 0.9), rand(-2.4, 2.4)));
          this.target.copy(out);
          this.targetSpeed = t.max * 0.85;
          this.flareTarget = 0.5;
        } else {
          this.pickTarget(ctx);
          this.stateTime = 0;
          this.setState('cruise');
        }
      }
      // gentle host-rubbing: press close and wiggle laterally
      if (this.state !== 'dart' && Math.random() < 0.004) {
        this.setState('rub');
        this.target.copy(ctx.anemone.position).add(new THREE.Vector3(0, 1.1, 0));
      }
    } else if (this.state === 'cruise') {
      this.targetSpeed = t.cruise;
      if (dist < 0.5 || this.stateTime > 3.0) {
        this.pickTarget(ctx);
        this.stateTime = 0;
        this.setState('hover');
      }
    } else if (this.state === 'dart') {
      this.targetSpeed = t.max * 0.9;
      if (dist < 0.55 || this.stateTime > 1.8) {
        this.setState('hover');
        this.target.copy(this.home).add(new THREE.Vector3(rand(-0.9, 0.9), rand(-0.3, 0.6), rand(-0.9, 0.9)));
      }
    } else if (this.state === 'rub') {
      this.targetSpeed = 0.15;
      this.flapTarget = 2.0;
      this.flareTarget = 0.55;
      if (this.stateTime > 2.4) {
        this.setState('hover');
        this.target.copy(this.home).add(new THREE.Vector3(rand(-1.2, 1.2), rand(-0.2, 0.7), rand(-1.2, 1.2)));
      }
    } else if (this.state === 'charge') {
      // territorial rush at the "intruder" then a swagger back
      this.targetSpeed = t.max;
      this.flareTarget = 0.9;
      this.flapTarget = 1.8;
      this.exciteTarget = 0.55;
      this.target.copy(this.threatPos);
      this.mouthOpen = 0.4;
      if (dist < 0.7 || this.stateTime > 1.5) {
        this.setState('return');
        this.target.copy(this.home).add(new THREE.Vector3(rand(-0.7, 0.7), rand(-0.2, 0.5), rand(-0.7, 0.7)));
        this.threatTimer = 1.2;
      }
    } else if (this.state === 'return' || this.state === 'react') {
      this.targetSpeed = t.cruise * 0.9;
      this.flareTarget = 0.45;
      if (dist < 0.7 || this.stateTime > 2.6) {
        this.setState('hover');
        this.exciteTarget = 0.08;
      }
    } else {
      this.setState('hover');
      this.pickTarget(ctx);
    }
  }

  // --- Zebrasoma flavescens ----------------------------------------------
  tang(dt, ctx, dist) {
    const t = this.tuning;
    this.targetSpeed = t.cruise;
    this.flapTarget = 1.0;
    this.mouthOpen = undefined;
    if (this.state !== 'flare' && this.state !== 'graze') this.flareTarget = t.baseFlare;

    if (this.state === 'cruise' || this.state === 'idle') {
      this.exciteTarget = 0.1;
      if (dist < 0.9 || this.stateTime > rand(2.4, 4.6)) {
        const r = Math.random();
        if (r < 0.42) {
          // pause to graze algae off the rock / sand
          this.setState('graze');
          this.target.copy(this.pos).add(new THREE.Vector3(rand(-1, 1), rand(-1.2, -0.5), rand(-1, 1)));
          this.flareTarget = 0.5;
        } else if (r < 0.55) {
          this.setState('flare');
          this.flareTarget = 1.15;
          this.exciteTarget = 0.55;
          this.flapTarget = 0.7;
        } else if (r < 0.7) {
          this.setState('flick');
          this.pickTarget(ctx);
          this.targetSpeed = t.max;
        } else {
          this.pickTarget(ctx);
          this.stateTime = 0;
        }
      }
    } else if (this.state === 'graze') {
      this.targetSpeed = 0.16;
      this.flapTarget = 1.5;
      this.mouthOpen = 0.25 + 0.25 * Math.sin(this.time * 9.0);
      // nose down pecking posture
      this.target.copy(this.pos).add(new THREE.Vector3(this.forward.x * 0.4, -0.55, this.forward.z * 0.4));
      if (this.stateTime > rand(1.8, 3.2)) {
        this.setState('cruise');
        this.pickTarget(ctx);
      }
    } else if (this.state === 'flare') {
      this.targetSpeed = 0.12;
      this.flareTarget = 1.25;
      this.flapTarget = 0.55;
      this.exciteTarget = 0.7;
      if (this.stateTime > 1.6) {
        this.setState('cruise');
        this.exciteTarget = 0.1;
      }
    } else if (this.state === 'flick') {
      this.targetSpeed = t.max;
      this.flareTarget = 0.2;
      if (dist < 1.0 || this.stateTime > 1.6) {
        this.setState('cruise');
        this.pickTarget(ctx);
      }
    } else if (this.state === 'react') {
      this.flareTarget = 1.0;
      this.exciteTarget = 0.4;
      if (this.stateTime > 1.4) this.setState('cruise');
    } else {
      this.setState('cruise');
      this.pickTarget(ctx);
    }
  }

  // --- Betta splendens ----------------------------------------------------
  betta(dt, ctx, dist) {
    const t = this.tuning;
    this.targetSpeed = t.cruise;
    this.flapTarget = 0.6;

    if (this.state === 'cruise' || this.state === 'idle') {
      this.flareTarget = t.baseFlare + 0.05 * Math.sin(this.time * 0.6);
      this.exciteTarget = 0.15;
      this.mouthOpen = undefined;
      if (dist < 0.5 || this.stateTime > rand(2.6, 5.2)) {
        if (this.time > this.nextDisplay && Math.random() < 0.7) {
          this.setState('display');
          this.flareTarget = 1.45;
          this.exciteTarget = 1.0;
          this.flapTarget = 0.22;
          this.nextDisplay = this.time + 16 + Math.random() * 12;
        } else if (this.time > this.nextGulp && Math.random() < 0.45) {
          this.setState('gulp');
          this.target.set(this.pos.x, ctx.bounds.maxY - 0.35, this.pos.z);
          this.nextGulp = this.time + 13 + Math.random() * 9;
        } else {
          this.pickTarget(ctx);
          this.stateTime = 0;
        }
      }
    } else if (this.state === 'display') {
      // flattened gill covers, fins at full spread, sinuous S-posture
      this.targetSpeed = 0.08;
      this.flareTarget = 1.5;
      this.exciteTarget = 1.0;
      this.flapTarget = 0.15;
      this.mouthOpen = 0.3;
      this.target.copy(this.pos).add(new THREE.Vector3(this.forward.x * 0.2, 0.25 * Math.sin(this.time * 0.9), this.forward.z * 0.2));
      if (this.stateTime > 3.4) {
        this.setState('cruise');
        this.exciteTarget = 0.2;
        this.pickTarget(ctx);
      }
    } else if (this.state === 'gulp') {
      // labyrinth organ: rise, break the surface film, take a breath
      this.targetSpeed = 0.95;
      this.flareTarget = 0.45;
      this.mouthOpen = this.pos.y > ctx.bounds.maxY - 0.9 ? 1.0 : 0.2;
      this.target.set(this.pos.x, ctx.bounds.maxY + 0.2, this.pos.z);
      if (this.stateTime > 1.2 && (this.pos.y > ctx.bounds.maxY - 0.9 || this.stateTime > 6.5)) {
        this.mouthOpen = 0.15;
        this.setState('descend');
        this.target.set(this.pos.x + rand(-1, 1), ctx.bounds.maxY - rand(1.2, 2.4), this.pos.z + rand(-1, 1));
        if (ctx.onBubble) ctx.onBubble(this.pos);
      }
    } else if (this.state === 'descend') {
      this.flareTarget = t.baseFlare;
      if (this.stateTime > 1.8) {
        this.setState('cruise');
        this.pickTarget(ctx);
      }
    } else if (this.state === 'react') {
      this.flareTarget = 1.35;
      this.exciteTarget = 0.8;
      this.targetSpeed = 0.3;
      if (this.stateTime > 2.2) this.setState('cruise');
    } else {
      this.setState('cruise');
      this.pickTarget(ctx);
    }
  }

  // --- Diodon holocanthus -------------------------------------------------
  puffer(dt, ctx, dist) {
    const t = this.tuning;
    this.targetSpeed = t.cruise;
    this.flapTarget = 1.6;
    this.mouthOpen = 0.2;

    if (this.state === 'cruise' || this.state === 'idle') {
      this.flareTarget = t.baseFlare;
      this.exciteTarget = 0.1;
      if (dist < 0.7 || this.stateTime > rand(3.0, 5.6)) {
        const r = Math.random();
        if (r < 0.34) {
          this.setState('curious');
          // investigate whatever is closest: the camera or a neighbouring fish
          const p = (ctx.camera && Math.random() < 0.5) ? ctx.camera.position : this.pos.clone().add(new THREE.Vector3(rand(-4, 4), rand(-0.5, 1), rand(-4, 4)));
          this.target.copy(p).lerp(this.pos, 0.35);
          this.target.y = THREE.MathUtils.clamp(this.target.y, ctx.bounds.minY + 0.8, ctx.bounds.maxY - 1);
        } else if (r < 0.55) {
          this.setState('blow');
          this.target.copy(this.pos).add(new THREE.Vector3(rand(-0.8, 0.8), -this.pos.y + ctx.bounds.minY + 0.65, rand(-0.8, 0.8)));
        } else {
          this.pickTarget(ctx);
          this.stateTime = 0;
        }
      }
    } else if (this.state === 'curious') {
      this.targetSpeed = 0.42;
      this.flapTarget = 2.0;
      this.flareTarget = 0.3;
      if (dist < 1.0 || this.stateTime > 4.2) {
        this.setState('cruise');
        this.pickTarget(ctx);
      }
    } else if (this.state === 'blow') {
      // hovers nose-down and blows water into the sand to uncover prey
      this.targetSpeed = 0.12;
      this.flapTarget = 2.4;
      this.mouthOpen = 0.55 + 0.35 * Math.sin(this.time * 4.0);
      this.target.copy(this.pos).add(new THREE.Vector3(this.forward.x * 0.3, -0.6, this.forward.z * 0.3));
      if (this.stateTime > 3.0) {
        this.setState('cruise');
        this.mouthOpen = 0.2;
        this.pickTarget(ctx);
      }
    } else if (this.state === 'inflate') {
      // anti-predator defence: gulp water, erect the spines, hang motionless
      this.targetSpeed = 0.06;
      this.inflateTarget = 1;
      this.flapTarget = 2.6;
      this.flareTarget = 0.1;
      this.exciteTarget = 0.25;
      this.mouthOpen = 0.9;
      this.target.copy(this.pos);
      if (this.stateTime > 2.6) {
        this.setState('deflate');
        this.mouthOpen = 0.3;
      }
    } else if (this.state === 'deflate') {
      this.inflateTarget = 0;
      this.targetSpeed = 0.2;
      if (this.stateTime > 2.0) {
        this.setState('cruise');
        this.pickTarget(ctx);
      }
    } else if (this.state === 'react' || this.state === 'exhibitStartle') {
      this.inflateTarget = 1;
      if (this.stateTime > 2.2) this.setState('deflate');
    } else {
      this.setState('cruise');
      this.pickTarget(ctx);
    }
  }

  // --- Coryphaena hippurus ------------------------------------------------
  mahi(dt, ctx, dist) {
    const t = this.tuning;
    this.targetSpeed = t.cruise;
    this.flapTarget = 0.9;
    this.flareTarget = 0.1;
    this.mouthOpen = undefined;

    if (this.state === 'cruise' || this.state === 'idle') {
      this.exciteTarget = 0.25;
      if (dist < 2.4 || this.stateTime > rand(2.4, 4.8)) {
        if (Math.random() < 0.45) {
          this.setState('burst');
          this.exciteTarget = 1.0;
          this.pickTarget(ctx);
          this.targetSpeed = t.max;
        } else {
          this.pickTarget(ctx);
          this.stateTime = 0;
        }
      }
    } else if (this.state === 'burst') {
      this.targetSpeed = t.max;
      if (ctx.prey) {
        // steer the hunting run through the bait ball
        this.target.lerp(ctx.prey.center, 0.06);
      }
      this.flareTarget = 0.02;
      this.flapTarget = 0.7;
      this.exciteTarget = 0.9;
      this.mouthOpen = 0.3;
      this.flapTarget = 0.6;
      if (dist < 1.8 || this.stateTime > 1.9) {
        this.setState('coast');
        this.exciteTarget = 0.35;
      }
    } else if (this.state === 'coast') {
      this.targetSpeed = t.cruise * 0.7;
      this.mouthOpen = undefined;
      if (this.stateTime > 1.6) {
        this.setState('cruise');
        this.pickTarget(ctx);
      }
    } else if (this.state === 'react' || this.state === 'exhibitStartle') {
      this.setState('burst');
      this.targetSpeed = t.max;
      this.exciteTarget = 1.0;
    } else {
      this.setState('cruise');
      this.pickTarget(ctx);
    }
  }

  /** studio/exhibit mode: a slow, fully displayed circle in front of camera */
  exhibit(dt, ctx) {
    this.stageAngle += dt * 0.42;
    const r = 2.5 + this.def.length * 0.45;
    const target = new THREE.Vector3(
      Math.cos(this.stageAngle) * r,
      0.55 + Math.sin(this.stageAngle * 0.7) * 0.22,
      Math.sin(this.stageAngle) * r * 0.55,
    );
    this.target.copy(target);
    this.targetSpeed = 0.55 + this.def.length * 0.08;
    this.flareTarget = Math.max(this.tuning.baseFlare, 0.72);
    this.exciteTarget = 0.22;
    this.flapTarget = this.id === 'betta' ? 0.45 : 0.8;
    this.mouthOpen = 0.15;
    if (this.inflateTarget > 0 && this.stateTime > 3.0) this.inflateTarget = 0;

    // steer without the usual wandering behaviours
    this.steer(dt, ctx);
    this.pose(dt, ctx);
  }
}

/** simple prey school: boid-ish flee + cohesion, used by the mahi's hunt */
export class PreySchool {
  constructor(scene, timeUniform, count = 34) {
    this.count = count;
    this.time = timeUniform;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.fish = [];
    const geo = makePreyGeometry();
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xbcd8e0, roughness: 0.22, metalness: 0.45,
      clearcoat: 0.8, clearcoatRoughness: 0.2, envMapIntensity: 1.1,
      iridescence: 0.25,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.dummy = new THREE.Object3D();
    this.group.add(this.mesh);
    for (let i = 0; i < count; i++) {
      this.fish.push({
        pos: new THREE.Vector3(rand(-3, 3), rand(2, 4), rand(-3, 3)),
        forward: new THREE.Vector3(-1, 0, 0),
        speed: rand(0.7, 1.2),
        phase: Math.random() * 6.28,
        scale: rand(0.16, 0.26),
      });
    }
    this.center = new THREE.Vector3(0, 3, 0);
  }

  update(dt, agents, bounds) {
    // find nearest predator
    let threat = null, threatD = 1e9;
    for (const a of agents) {
      if (a.id !== 'mahi') continue;
      const d = a.pos.distanceTo(this.center);
      if (d < threatD) { threatD = d; threat = a; }
    }
    for (const f of this.fish) {
      const desired = new THREE.Vector3();
      // cohesion
      desired.addScaledVector(this.center.clone().sub(f.pos), 0.35);
      // flee predator
      if (threat && threatD < 9) {
        const away = f.pos.clone().sub(threat.pos);
        const d = away.length();
        desired.addScaledVector(away.normalize(), THREE.MathUtils.clamp(7 / Math.max(d, 0.6), 0, 8));
      }
      // separation
      for (const o of this.fish) {
        if (o === f) continue;
        const d = f.pos.clone().sub(o.pos);
        const l = d.length();
        if (l < 0.55 && l > 1e-3) desired.addScaledVector(d.normalize(), (0.55 - l) * 2.2);
      }
      // bounds
      desired.x += (bounds.minX + 1 - f.pos.x) * 0.3 * (f.pos.x < bounds.minX + 1 ? 1 : 0);
      desired.x -= (f.pos.x - (bounds.maxX - 1)) * 0.3 * (f.pos.x > bounds.maxX - 1 ? 1 : 0);
      desired.y += (bounds.minY + 1.2 - f.pos.y) * 0.4 * (f.pos.y < bounds.minY + 1.2 ? 1 : 0);
      desired.y -= (f.pos.y - (bounds.maxY - 1)) * 0.4 * (f.pos.y > bounds.maxY - 1 ? 1 : 0);
      desired.z += (bounds.minZ + 1 - f.pos.z) * 0.3 * (f.pos.z < bounds.minZ + 1 ? 1 : 0);
      desired.z -= (f.pos.z - (bounds.maxZ - 1)) * 0.3 * (f.pos.z > bounds.maxZ - 1 ? 1 : 0);
      if (desired.lengthSq() > 1e-6) desired.normalize();
      const fleeBoost = threat && threatD < 6 ? 1.8 : 1;
      f.forward.lerp(desired, Math.min(1, dt * 2.4)).normalize();
      const targetSpeed = (fleeBoost > 1 ? 2.6 : 0.9) * fleeBoost;
      f.speed += (targetSpeed - f.speed) * Math.min(1, dt * 2.0);
      f.pos.addScaledVector(f.forward, f.speed * dt);
      f.pos.x = THREE.MathUtils.clamp(f.pos.x, bounds.minX + 0.4, bounds.maxX - 0.4);
      f.pos.y = THREE.MathUtils.clamp(f.pos.y, bounds.minY + 0.4, bounds.maxY - 1);
      f.pos.z = THREE.MathUtils.clamp(f.pos.z, bounds.minZ + 0.4, bounds.maxZ - 0.4);
      f.phase += dt * (4 + f.speed * 3);
    }
    // flock centre
    this.center.set(0, 0, 0);
    for (const f of this.fish) this.center.add(f.pos);
    this.center.multiplyScalar(1 / this.fish.length);

    // write instance matrices
    for (let i = 0; i < this.fish.length; i++) {
      const f = this.fish[i];
      this.dummy.position.copy(f.pos);
      tmpQ.setFromUnitVectors(FISH_FORWARD, f.forward);
      this.dummy.quaternion.copy(tmpQ);
      this.dummy.rotateX(Math.sin(f.phase) * 0.12);
      this.dummy.scale.setScalar(f.scale);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

function makePreyGeometry() {
  // tiny fusiform baitfish, unit length
  const geo = new THREE.BufferGeometry();
  const N = 14, R = 8;
  const pos = [], idx = [], uv = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const top = 0.10 * Math.sin(Math.PI * Math.pow(t, 0.7)) + 0.006;
    const bot = -0.085 * Math.sin(Math.PI * Math.pow(t, 0.65)) - 0.006;
    const w = 0.045 * Math.sin(Math.PI * Math.pow(t, 0.6)) + 0.004;
    for (let j = 0; j <= R; j++) {
      const th = (j / R) * Math.PI * 2;
      const c = Math.cos(th), s = Math.sin(th);
      const y = (c >= 0 ? top : bot) * Math.abs(c) ** 0.9;
      pos.push(t - 0.5, y, w * s);
      uv.push(j / R, t);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < R; j++) {
      const a = i * (R + 1) + j, b = a + 1, c = a + R + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}
