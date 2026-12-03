import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const esbuild = require(path.resolve(__dirname, "../ProjectZeroEditor/node_modules/esbuild"));

await esbuild.build({
  entryPoints: [path.join(__dirname, "MegashipViewerApp.js")],
  bundle: true,
  format: "esm",
  outfile: path.join(__dirname, "MegashipBundle.js"),
  nodePaths: [path.resolve(__dirname, "../ProjectZeroEditor/node_modules")],
  sourcemap: false,
  target: ["es2022"],
});

console.log("[Level2Megaship] Built MegashipBundle.js successfully.");
