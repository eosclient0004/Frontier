import { build } from "../ProjectZeroEditor/node_modules/esbuild/lib/main.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const nodeModules = path.resolve(here, "../ProjectZeroEditor/node_modules");

await build({
  entryPoints: [path.join(here, "BridgeViewerApp.js")],
  bundle: true,
  format: "esm",
  minify: true,
  sourcemap: false,
  target: ["es2022"],
  outfile: path.join(here, "BridgeBundle.js"),
  nodePaths: [nodeModules],
});

console.log("Built Experimental/Level1Bridge/BridgeBundle.js");
