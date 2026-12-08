# Verification tools

These were used to validate the level without a display.

## Shader validation (`shader-scan.mjs` + `glslc.c`)

`shader-scan.mjs` loads the scene, pulls every shader source out of every
material (custom `ShaderMaterial`s *and* the programs three.js assembles for
patched `MeshStandardMaterial`s), converts them to the ES 3.0 form three emits,
and writes a payload. `glslc.c` compiles and links each program through real
ANGLE/SwiftShader EGL (GL ES 3.1) and reports failures.

228/228 programs compile and link. To re-run you need a GL driver set; with the
SwiftShader build shipped in `@sparticuz/chromium`:

```bash
node tools/shader-scan.mjs                       # writes /tmp/qa/shader-payload.txt
cc tools/glslc.c -Iinc -Llib -lEGL -lGLESv2 -o glslc   # headers/lib from SwiftShader
LD_LIBRARY_PATH=lib VK_ICD_FILENAMES=lib/vk_swiftshader_icd.json ./glslc < /tmp/qa/shader-payload.txt
```

## The GLSL3 trap (read this before touching shaders)

three.js has **two mutually exclusive** ways to compile a `ShaderMaterial`, and
getting them backwards breaks every custom shader in the scene at once. It is
also invisible to a self-consistent harness: if the harness reproduces the same
wrong assumption as the source, everything "passes" while the browser shows
`useProgram: program not valid` thousands of times and renders nothing.

### Mode A - default (no `glslVersion`) - what this project uses

three emits `#version 300 es` itself and then defines:

```glsl
// vertex
#define attribute in
#define varying out
// fragment
#define varying in
layout(location = 0) out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
```

So hand-written shaders keep the classic idiom and need **no** prologue:

```glsl
varying vec2 vUv;
void main(){ ... gl_FragColor = vec4(col, 1.0); }
```

### Mode B - `glslVersion: THREE.GLSL3`

three omits **both** the `pc_fragColor` declaration and the `gl_FragColor`
define. The shader must declare its own output and may not write
`gl_FragColor`.

### The two classic failures

1. **Own `#version`** - three already emitted one, so yours lands after its
   prefix and every program dies with
   `'version' : #version directive must occur before anything else`.
2. **Writing `gl_FragColor` in Mode B** - `'gl_FragColor' : undeclared
   identifier`, and `useProgram: program not valid` at runtime.

Do not mix them. Do not prepend a prologue. `shader-scan.mjs` runs a source
guard that fails on both an inline `#version` and any self-declared fragment
output, and its harness now mirrors Mode A.
