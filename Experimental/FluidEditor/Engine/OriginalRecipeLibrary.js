// Generated from ../ParticleEditor/Engine/presets.js by GenerateOriginalRecipes.mjs.
// These are source settings, not Fluid particle template equivalents.
export const OriginalRecipes = Object.freeze([
    {
        "Id": "sparks",
        "Name": "Sparks",
        "Group": "Effects",
        "Parameters": {
            "kind": 0,
            "shape": 0,
            "leafMode": 0,
            "blend": "add",
            "capacity": 3000,
            "rate": 160,
            "emitShape": 0,
            "origin": [
                -3,
                0.4,
                0
            ],
            "radius": 0.1,
            "boxHalf": [
                0,
                0,
                0
            ],
            "dir": [
                0,
                1,
                0
            ],
            "spread": 0.6,
            "speedMin": 2,
            "speedMax": 6,
            "drag": 0.5,
            "gravity": 1,
            "lifeMin": 0.6,
            "lifeMax": 1.6,
            "sizeStart": 0.035,
            "sizeEnd": 0.01,
            "sizeScale": 1,
            "colA": [
                1,
                0.92,
                0.55,
                1
            ],
            "colB": [
                1,
                0.35,
                0.05,
                0
            ],
            "colC": [
                1,
                1,
                0.3,
                1
            ],
            "windCoupling": 0.25,
            "bounce": 0.35,
            "buoyancy": 0,
            "flutter": 0,
            "temperature": 0.6,
            "epsilon": 0.15,
            "sigma": 0.08,
            "damping": 2,
            "reactRate": 4,
            "dissociation": 0.3,
            "reactRadius": 0.12,
            "fracA": 0.5,
            "simDt": 0.004,
            "pulseHz": 0,
            "pulseDepth": 0,
            "swarmRadius": 1.2,
            "burstEvery": 0,
            "burstCount": 120,
            "burstAtOrigin": false,
            "visible": true
        }
    }
]);
export const OriginalRecipeById = Object.freeze(Object.fromEntries(OriginalRecipes.map((recipe) => [recipe.Id, recipe])));
