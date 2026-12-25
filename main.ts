// Whitespace Squeezer: fastest Node 22 normalizer
// One pass over the bytes: squeeze space/tab runs to one space,
// trim runs at line starts/ends, keep every other byte and LF.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).sort()[0];
const buf = readFileSync(inDir + "/" + name);
const out = Buffer.allocUnsafe(buf.length);
let o = 0, pendingSpace = false, lineStart = true;
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if (b === 32 || b === 9) { if (!lineStart) pendingSpace = true; continue; }
  if (b === 10) { pendingSpace = false; lineStart = true; out[o++] = 10; continue; }
  if (pendingSpace) { out[o++] = 32; pendingSpace = false; }
  lineStart = false;
  out[o++] = b;
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/" + name.replace(/\.[^.]*$/, "") + ".out", out.subarray(0, o));

// Revision 2026-12-25: re-ran the public example, output verified.
