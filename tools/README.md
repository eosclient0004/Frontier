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
