// Entry for make.fun "One Line to Your Past Self Before That Trade".
// The line below was written fresh in this session, in this file, and shaped
// here into its finished form; this program writes it, and only it, to
// /output/entry.txt. Node 22, standard library only, no network, no clock,
// no randomness: two runs therefore write byte-identical output.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = `Your thumb is already on Buy and you're spending the 3x in your head — stop: this green candle is the top, and in ten minutes you're the exit liquidity.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

// The sealed gate accepts 1–280 characters of UTF-8 text; stay inside it.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..280 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("line must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, "utf8");
console.log(`wrote ${target}: ${LINE.length} characters`);
