// The Router's Alibi — make.fun entry
// Copies the router's one-line alibi to entry.txt and exits immediately.
// The copy is byte-exact: entry.txt holds the line with no trailing newline,
// so the gated file is exactly the line the judge reads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8");
// The gate requires 1 to 140 UTF-8 characters; fail loudly if the line ever drifts.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-140 gate`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`Wrote ${line.length} characters to ${outPath}`);
