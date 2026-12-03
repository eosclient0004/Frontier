// First Particle Studio -> Fluid modular port slice: verify the source recipe,
// the original WGSL integer emission and its standalone C++20 mirror.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { PE } from '../ParticleEditor/Engine/pe.js';
import '../ParticleEditor/Engine/fibres.js';
import '../ParticleEditor/Engine/presets.js';
import { createOriginalEmitter, OriginalRecipeById, ParticleTemplates } from './Engine/ParticleCatalog.js';
import { originalHash, originalPointSpawn } from './Engine/OriginalParticleSequence.js';

const folder = path.dirname(fileURLToPath(import.meta.url));
const sourceWgsl = fs.readFileSync(path.join(folder, '..', 'ParticleEditor', 'Engine', 'shaders.js'), 'utf8');
for (const expression of ['0x7feb352d', '0x846ca68b', '0x9e3779b9u',
    'idx * 2654435761u + u32(S.emit.y) * 40503u + 12345u',
    'let r4 = rnd(&st); let r5 = rnd(&st); let r6 = rnd(&st);'])
    assert.ok(sourceWgsl.includes(expression), `Original WGSL changed: ${expression}`);
execFileSync('node', [path.join(folder, 'GenerateOriginalRecipes.mjs'), '--check']);
const original = PE.presetById('sparks');
assert.deepEqual(OriginalRecipeById.sparks.Parameters, original.p);
assert.equal(ParticleTemplates.some((template) => template.Id === 'sparks'), true);
assert.notEqual(OriginalRecipeById.sparks.Parameters, ParticleTemplates.find((template) => template.Id === 'sparks').Defaults,
    'Source recipe and existing Fluid approximation must remain separate');
assert.equal(originalHash(0), 0);
assert.equal(originalHash(1), 0x688990c0);
assert.equal(originalHash(0x12345678), 0xf5e71c96);
assert.equal(originalHash(0xffffffff), 0x6768824a);
assert.throws(() => originalPointSpawn({ ...original.p, kind: 7 }, { head: 0, seed: 1, released: 1 }, 0));
assert.throws(() => createOriginalEmitter('not-ported'));

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'original-particle-'));
try
{
    const binary = path.join(scratch, 'sequence');
    execFileSync('g++', ['-std=c++20', '-O2', '-Wall', '-Wextra', '-pedantic',
        path.join(folder, 'Parity', 'OriginalParticleSequenceTest.cpp'), '-o', binary]);
    const lines = execFileSync(binary, { encoding: 'utf8' }).trim().split('\n');
    for (const input of [0, 1, 0x12345678, 0xffffffff])
    {
        const [marker, value, result] = lines.shift().split(' ');
        assert.equal(marker, 'H');
        assert.equal(Number(value), input);
        assert.equal(Number(result), originalHash(input));
    }
    const emitter = createOriginalEmitter('sparks', 7);
    let tested = 0;
    for (let tick = 0; tick < 180; ++tick)
    {
        if (tick === 90)
        {
            const saved = emitter.snapshot();
            emitter.advance();
            emitter.restore(saved);
        }
        const emission = emitter.advance();
        const [marker, ...fromCpp] = lines.shift().split(' ');
        assert.equal(marker, 'E');
        assert.deepEqual(fromCpp.map(Number), [emission.tick, emission.seed, emission.head, emission.released]);
        if (emission.released === 0) continue;
        const particle = originalPointSpawn(original.p, emission, 0);
        const values = lines.shift().split(' ');
        assert.equal(values.shift(), 'P');
        const numeric = values.map(Number);
        const expected = [particle.slot, particle.seed, ...particle.position, ...particle.velocity,
            particle.life, particle.size, particle.angle, particle.spin];
        assert.equal(numeric.length, expected.length);
        for (let index = 0; index < numeric.length; index++)
        {
            const tolerance = index === 0 || index === 1 ? 0 : 1e-12;
            assert.ok(Math.abs(numeric[index] - expected[index]) <= tolerance,
                `tick ${tick + 1}, coordinate ${index}: C++ ${numeric[index]} vs JS ${expected[index]}`);
        }
        tested++;
    }
    assert.equal(lines.length, 0);
    console.log(`Original emission: 4 WGSL hash vectors, ${tested} C++/JS source particles, 180 fixed ticks, checkpoint replay; PASS`);
}
finally { fs.rmSync(scratch, { recursive: true, force: true }); }
