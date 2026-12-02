// Every line Manu says, for every demo car -> public/voice/script.json (for ElevenLabs, see tools/make_voice.py).
// Run: node tools/export_script.mjs   (needs the dev dependencies: npm install)
import { build } from "esbuild";
import { writeFileSync, mkdirSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";
const out = "tools/.script.bundle.mjs";
await build({ entryPoints: ["src/services/script.ts"], bundle: true, format: "esm", platform: "node", outfile: out, loader: { ".png": "empty" }, nodePaths: [path.resolve("node_modules"), "/opt/npm-tools/node_modules"], logLevel: "error" });
const { ALL_LINES } = await import(pathToFileURL(out).href);
rmSync(out);
const bad = ALL_LINES.filter(l => /\b\w+['’](t|re|ll|ve|d)\b/i.test(l.text));
if (bad.length) console.warn("contractions:", bad.map(l => l.id));
mkdirSync("public/voice", { recursive: true });
writeFileSync("public/voice/script.json", JSON.stringify({ lines: ALL_LINES }, null, 1));
console.log(ALL_LINES.length, "lines ->", "public/voice/script.json");
