//============================================================================================================================================
//                                                                 BUILD.MJS
//============================================================================================================================================
// 🧩 Bundles the tool deck preview (including the embedded Particle Workspace UI: Outliner, Inspector, Timeline, and custom Header)
//    into one standalone ToolDeck.html. Automatically scopes Experimental/FluidEditor/Styles/FluidEditor.css under .pz-particle-embed
//    so zero FluidEditor rules leak into ToolDeck's other workspaces.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const Folder = path.dirname(fileURLToPath(import.meta.url));
const Editor = path.resolve(Folder, "../..");
const RepoRoot = path.resolve(Folder, "../../../..");
const Require = createRequire(path.join(Editor, "package.json"));
const { build } = Require("esbuild");
const Shared = (Name) => path.join(Editor, "node_modules", Name);

//------------------------------------------------------------------------------------------------------------------------
//                                  SCOPE FLUIDEDITOR.CSS UNDER .pz-particle-embed
//------------------------------------------------------------------------------------------------------------------------

function scopeFluidCss(rawCss)
{
  // Strip comments cleanly while preserving strings
  const cleaned = rawCss.replace(/\/\*[\s\S]*?\*\//g, "");
  let out = "";
  let i = 0;
  const n = cleaned.length;

  function scopeSelectorList(selText)
  {
    // Split on top-level commas
    const parts = [];
    let depth = 0;
    let cur = "";
    for (const ch of selText)
    {
      if (ch === "(" || ch === "[") depth++;
      if (ch === ")" || ch === "]") depth--;
      if (ch === "," && depth === 0) { parts.push(cur.trim()); cur = ""; }
      else cur += ch;
    }
    if (cur.trim()) parts.push(cur.trim());

    return parts.map((sel) =>
    {
      if (!sel) return sel;
      if (sel === ":root" || sel === "html" || sel === "body" || sel === "html, body") return ".pz-particle-embed";
      if (sel === "*") return ".pz-particle-embed, .pz-particle-embed *";
      if (/^::/.test(sel)) return `.pz-particle-embed${sel}`;
      if (/^(html|body)\b/.test(sel)) return sel.replace(/^(html|body)\b/, ".pz-particle-embed");
      if (/^:root\b/.test(sel)) return sel.replace(/^:root\b/, ".pz-particle-embed");
      return `.pz-particle-embed ${sel}`;
    }).join(", ");
  }

  function processBlock(css)
  {
    let result = "";
    let idx = 0;
    const len = css.length;
    while (idx < len)
    {
      while (idx < len && /\s/.test(css[idx])) { result += css[idx++]; }
      if (idx >= len) break;

      if (css[idx] === "@")
      {
        const start = idx;
        while (idx < len && css[idx] !== "{" && css[idx] !== ";") idx++;
        if (idx < len && css[idx] === ";")
        {
          result += css.slice(start, ++idx);
          continue;
        }
        const header = css.slice(start, idx).trim();
        // Find matching closing brace
        let depth = 0;
        const bodyStart = idx + 1;
        while (idx < len)
        {
          if (css[idx] === "{") depth++;
          else if (css[idx] === "}") { depth--; if (depth === 0) { idx++; break; } }
          idx++;
        }
        const inner = css.slice(bodyStart, idx - 1);
        if (/^@font-face/i.test(header))
        {
          // AlloyFonts.css already inlines DM Sans 300-700 & Space Grotesk 400-600
        }
        else if (/^@(keyframes|-webkit-keyframes)/i.test(header))
        {
          result += `${header} {${inner}}\n`;
        }
        else
        {
          result += `${header} {\n${processBlock(inner)}\n}\n`;
        }
      }
      else
      {
        const selStart = idx;
        while (idx < len && css[idx] !== "{") idx++;
        if (idx >= len) break;
        const selector = css.slice(selStart, idx).trim();
        let depth = 0;
        const bodyStart = idx + 1;
        while (idx < len)
        {
          if (css[idx] === "{") depth++;
          else if (css[idx] === "}") { depth--; if (depth === 0) { idx++; break; } }
          idx++;
        }
        const body = css.slice(bodyStart, idx - 1);
        result += `${scopeSelectorList(selector)} {${body}}\n`;
      }
    }
    return result;
  }

  out = `/* Auto-generated from Experimental/FluidEditor/Styles/FluidEditor.css — scoped under .pz-particle-embed */\n`
      + processBlock(cleaned)
      + `\n.pz-particle-embed { font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Inter", system-ui, sans-serif; color: var(--text-primary, #f2f3f5); }\n`
      + `.pz-particle-embed .panel-body { height: 100%; overflow-y: auto; }\n`;
  return out;
}

const FluidCssPath = path.join(RepoRoot, "Experimental/FluidEditor/Styles/FluidEditor.css");
const ScopedCssPath = path.join(Folder, "ParticleEmbed.css");
fs.writeFileSync(ScopedCssPath, scopeFluidCss(fs.readFileSync(FluidCssPath, "utf8")));

const Output = await build({
  alias: { react: Shared("react"), "react-dom": Shared("react-dom"), "lucide-react": Shared("lucide-react") },
  entryPoints: [path.join(Folder, "Preview.jsx")],
  bundle: true,
  loader: { ".png": "dataurl", ".webp": "dataurl", ".svg": "dataurl", ".woff2": "dataurl" },
  write: false,
  minify: true,
  format: "iife",
  outdir: Folder,
  define: { "process.env.NODE_ENV": '"production"' },
  target: ["chrome111", "firefox128", "safari16.4"],
  logLevel: "warning",
});
const Bundle = Output.outputFiles.find((File) => File.path.endsWith(".js")).text;
const Style = Output.outputFiles.find((File) => File.path.endsWith(".css")).text;
const EditorIndex = path.join(Editor, "index.html");
const Fonts = fs.existsSync(EditorIndex)
  ? (fs.readFileSync(EditorIndex, "utf8").match(/@font-face\{font-family:'DM Sans'[^}]*\}/g) || []).join("\n")
  : "";
const Page = path.join(Folder, "ToolDeck.html");
fs.writeFileSync(
  Page,
  `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Frontier — ToolDeck &amp; Particle Workspace</title><style>${Fonts}\n${Style}</style></head><body><div id="Preview"></div><script>${Bundle.replaceAll("</script", "<\\/script")}</script></body></html>\n`,
);
console.log(`Built ToolDeck.html (${(fs.statSync(Page).size / 1024).toFixed(0)} KiB, ParticleEmbed.css scoped cleanly).`);
