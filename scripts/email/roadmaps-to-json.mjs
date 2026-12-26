// Prints the buyer and seller roadmap data (src/lib/*-roadmap-data.ts) as JSON,
// so scripts/email/templates.py builds the roadmap emails from the same words as the site.
import fs from "node:fs";
import path from "node:path";

const lib = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "..", "src", "lib");
const out = {};
for (const [key, file, copy, paths, pdf] of [
  ["buyer", "buyer-roadmap-data.ts", "roadmapCopy", "roadmapPaths", "roadmapPdf"],
  ["seller", "seller-roadmap-data.ts", "sellerRoadmapCopy", "sellerRoadmapPaths", "sellerRoadmapPdf"],
]) {
  let s = fs.readFileSync(path.join(lib, file), "utf8").replace(/\r/g, "");
  s = s.replace(/^import .*$/gm, "");
  s = s.replace(/export type [A-Za-z]+ = \{[\s\S]*?\n\};/g, "");
  s = s.replace(/export const (\w+)(: [^=]+)? = /g, "exports.$1 = ").replace(/ as const;/g, ";");
  const m = { exports: {} };
  new Function("exports", s)(m.exports);
  out[key] = { copy: m.exports[copy], paths: m.exports[paths], pdf: m.exports[pdf] };
}
process.stdout.write(JSON.stringify(out));
