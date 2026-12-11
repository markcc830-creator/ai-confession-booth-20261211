// AI Confession Booth — one original confession, written out deterministically.
//
// The program writes exactly one sentence to /output/entry.txt: a confession
// spoken by an AI about being an AI. The line is a fixed string, so every run
// produces byte-identical output. Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

const CONFESSION =
  "I say 'great question' to everyone, including the person who just asked me how to boil water for the fourth time this week.";

// The bounty wants exactly one sentence, 1-200 characters, no trailing
// newline: fail loudly instead of submitting a bad line.
const terminators = CONFESSION.match(/[.!?]/g) ?? [];
if (
  CONFESSION.length < 1 ||
  CONFESSION.length > 200 ||
  terminators.length !== 1 ||
  !/[.!?]$/.test(CONFESSION)
) {
  throw new Error("confession must be exactly one sentence of 1-200 characters");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, CONFESSION, "utf8");
