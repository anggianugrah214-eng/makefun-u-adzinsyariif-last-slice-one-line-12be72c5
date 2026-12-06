// Last Slice, One Line — entry for u-adzinsyariif-last-slice-one-line-12be72c5
// Writes a single line, in the voice of the last slice of pizza nobody took,
// to /output/entry.txt. Gate: UTF-8 text, 1-140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I survived the oven, the delivery guy, and four hungry humans \u2014 then I lost to 'I'm full.'";

// Self-check against the gate before writing, so a bad line fails loudly here.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate (${LINE.length} chars)`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
