// Particle Studio (Frontier-OLD, Experimental/ParticleEditor) emission contract.
// Source: Engine/shaders.js emitParticles + ParticleEditor.js Advance + Engine/engine.js fillSys.
// This module is intentionally independent of WebGL and of the current ParticleSimulation:
// do not render a source recipe through the old Fluid particle shaders and call it parity.
// The original used variable wall-clock time and Math.random for bursts; this fixed-tick
// contract covers regular emission only. Bursts, wind, shading and integration need separate ports.

const uint32 = (value) => value >>> 0;

/** Exact WGSL hash(u32), with wrapping multiply rather than JS double multiplication. */
export function originalHash(value)
{
    let result = uint32(value);
    result = uint32(result ^ (result >>> 16));
    result = Math.imul(result, 0x7feb352d) >>> 0;
    result = uint32(result ^ (result >>> 15));
    result = Math.imul(result, 0x846ca68b) >>> 0;
    return uint32(result ^ (result >>> 16));
}

/** Exact WGSL rnd: mutate the u32 seed, return its low 24 bits / 2^24. */
export function originalRandom(state)
{
    state.value = originalHash(uint32(state.value + 0x9e3779b9));
    return (state.value & 0xffffff) / 16777216;
}

/** FillSys stores this number in f32 before the shader casts it back to u32. */
export function originalSeed(tick, systemNumber)
{
    return Math.fround(uint32(tick * 7919 + systemNumber * 104729)) >>> 0;
}

/** Original Accumulated += rate * dt; release=floor; head advances modulo capacity. */
export class OriginalParticleSequence
{
    constructor(capacity, rate, systemNumber = 0)
    {
        if (!Number.isInteger(capacity) || capacity < 1 || !Number.isFinite(rate) || rate < 0 ||
            !Number.isInteger(systemNumber) || systemNumber < 0)
            throw new RangeError('A source emitter needs a positive capacity, non-negative rate and system number.');
        this.capacity = capacity;
        this.rate = rate;
        this.systemNumber = systemNumber;
        this.head = 0;
        this.accumulated = 0;
        this.tick = 0;
    }

    advance(deltaTime = 1 / 60)
    {
        if (!Number.isFinite(deltaTime) || deltaTime <= 0) throw new RangeError('Tick duration must be positive.');
        this.tick += 1;
        this.accumulated += this.rate * deltaTime;
        const released = Math.min(this.capacity, Math.floor(this.accumulated));
        // Preserve the original's fractional carry even when release is clamped to capacity.
        this.accumulated -= Math.floor(this.accumulated);
        const result = { tick: this.tick, seed: originalSeed(this.tick, this.systemNumber), head: this.head, released };
        this.head = (this.head + released) % this.capacity;
        return result;
    }

    snapshot() { return { tick: this.tick, head: this.head, accumulated: this.accumulated }; }
    restore(snapshot)
    {
        if (!Number.isSafeInteger(snapshot.tick) || snapshot.tick < 0 || !Number.isInteger(snapshot.head) ||
            snapshot.head < 0 || snapshot.head >= this.capacity || !Number.isFinite(snapshot.accumulated) ||
            snapshot.accumulated < 0 || snapshot.accumulated >= 1)
            throw new RangeError('Invalid source emitter checkpoint.');
        this.tick = snapshot.tick;
        this.head = snapshot.head;
        this.accumulated = snapshot.accumulated;
    }
}

/** The source WGSL emitParticles for kind 0, point origin (sparks, strike sparks).
 * No other kind/shape is silently approximated. Values are per particle, not rendered pixels.
 */
export function originalPointSpawn(recipe, emission, index)
{
    if (recipe.kind !== 0 || recipe.emitShape !== 0 || recipe.shape !== 0)
        throw new RangeError('Only the original kind 0 / point origin / streak shape is ported.');
    if (!Number.isInteger(index) || index < 0 || index >= emission.released)
        throw new RangeError('Emission index is outside this tick.');
    const slot = (emission.head + index) % recipe.capacity;
    const state = { value: originalHash(uint32(Math.imul(slot, 2654435761) + Math.imul(emission.seed, 40503) + 12345)) };
    const r = Array.from({ length: 7 }, () => originalRandom(state));
    const direction = recipe.dir;
    const length = Math.hypot(...direction) || 1;
    const d = direction.map((component) => component / length);
    const helper = Math.abs(d[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0];
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const tangent = cross(helper, d);
    const tangentLength = Math.hypot(...tangent);
    if (!(tangentLength > 0)) throw new RangeError('Invalid source launch direction.');
    const t = tangent.map((component) => component / tangentLength);
    const b = cross(d, t);
    const cosTheta = 1 - r[4] * (1 - Math.cos(recipe.spread));
    const sinTheta = Math.sqrt(Math.max(0, 1 - cosTheta * cosTheta));
    const phi = 6.2831853 * r[5];
    const local = [sinTheta * Math.cos(phi), sinTheta * Math.sin(phi), cosTheta];
    const speed = recipe.speedMin + (recipe.speedMax - recipe.speedMin) * r[6];
    const velocity = d.map((component, axis) =>
        (t[axis] * local[0] + b[axis] * local[1] + component * local[2]) * speed);
    return {
        slot,
        position: [...recipe.origin],
        velocity,
        age: 0,
        life: recipe.lifeMin + (recipe.lifeMax - recipe.lifeMin) * r[3],
        colour: [...recipe.colA],
        size: recipe.sizeStart * recipe.sizeScale,
        angle: r[0] * 6.2831853,
        spin: (r[1] - 0.5) * 4,
        seed: state.value & 0xffffff,
    };
}
