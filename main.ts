// The Funniest Deadline Excuse — make.fun entry (program/v1).
// Writes one spoken-sounding deadline excuse, exactly one line, to entry.txt.
// The sealed gate wants UTF-8 text of 1-120 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I finished it, then my toddler renamed the file 'poop' and deleted the folder.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`line fails the 1-120 character gate (${LINE.length} chars)`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
const back = readFileSync(target, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the gated line after write");
}
console.log(`wrote ${LINE.length} characters to ${target}`);
