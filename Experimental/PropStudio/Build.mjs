import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "../ProjectZeroEditor/node_modules/esbuild/lib/main.js";

const dir = path.dirname(fileURLToPath(import.meta.url));
const nodeModulesDir = path.resolve(dir, "../ProjectZeroEditor/node_modules");

await build({
  entryPoints: [path.join(dir, "PropStudioApp.js")],
  bundle: true,
  format: "esm",
  sourcemap: false,
  target: ["es2022"],
  outfile: path.join(dir, "PropStudioBundle.js"),
  nodePaths: [nodeModulesDir],
});

console.log("[PropStudio] Built Experimental/PropStudio/PropStudioBundle.js");
