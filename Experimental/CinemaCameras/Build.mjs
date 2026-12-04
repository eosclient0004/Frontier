import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "../ProjectZeroEditor/node_modules/esbuild/lib/main.js";

const dir = path.dirname(fileURLToPath(import.meta.url));
const nodeModulesDir = path.resolve(dir, "../ProjectZeroEditor/node_modules");
const threeWebGPU = path.join(nodeModulesDir, "three/build/three.webgpu.js");

const threeWebGPUPlugin = {
  name: "three-webgpu-exact",
  setup(b) {
    b.onResolve({ filter: /^three$/ }, () => ({ path: threeWebGPU }));
  },
};

await build({
  entryPoints: [path.join(dir, "CameraViewerApp.js")],
  bundle: true,
  format: "esm",
  sourcemap: false,
  target: ["es2022"],
  outfile: path.join(dir, "CameraBundle.js"),
  nodePaths: [nodeModulesDir],
  plugins: [threeWebGPUPlugin],
});

console.log("[CinemaCameras] Built Experimental/CinemaCameras/CameraBundle.js (WebGPU + WebGL2 unified bundle)");
