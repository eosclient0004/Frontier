// Copy supported source recipes verbatim from the frozen Frontier-OLD Particle Studio.
// Keep this independent of Fluid's existing particle templates: those do not have source parity.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PE } from '../ParticleEditor/Engine/pe.js';
import '../ParticleEditor/Engine/fibres.js';
import '../ParticleEditor/Engine/presets.js';

const folder = path.dirname(fileURLToPath(import.meta.url));
const ids = ['sparks']; // Kind 0 / point origin / streak: first emission slice only.
const recipes = ids.map((id) =>
{
    const source = PE.presetById(id);
    if (!source || source.p.kind !== 0 || source.p.emitShape !== 0 || source.p.shape !== 0)
        throw new Error(`Unsupported original recipe ${id}`);
    return { Id: source.id, Name: source.name, Group: source.group, Parameters: source.p };
});
const output = [
    '// Generated from ../ParticleEditor/Engine/presets.js by GenerateOriginalRecipes.mjs.',
    '// These are source settings, not Fluid particle template equivalents.',
    `export const OriginalRecipes = Object.freeze(${JSON.stringify(recipes, null, 4)});`,
    'export const OriginalRecipeById = Object.freeze(Object.fromEntries(OriginalRecipes.map((recipe) => [recipe.Id, recipe])));',
    '',
].join('\n');
const target = path.join(folder, 'Engine', 'OriginalRecipeLibrary.js');
if (process.argv.includes('--check'))
{
    if (fs.readFileSync(target, 'utf8') !== output) throw new Error('Original recipe library differs from Particle Studio');
    console.log('Original recipe library matches Particle Studio');
}
else
{
    fs.writeFileSync(target, output);
    console.log(`Wrote ${path.relative(folder, target)} (${recipes.length} supported recipe)`);
}
