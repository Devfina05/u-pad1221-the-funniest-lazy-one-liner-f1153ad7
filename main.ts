// The Funniest Lazy One-Liner — make.fun entry
// A tiny program that writes one lazy one-liner to /output/entry.txt.
// The gate requires UTF-8 text of 1-200 characters, a single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a to-do list that is itself an act of procrastination,
// performed with growing confidence.
const ONE_LINER =
  'My to-do list is just the word "later" written 47 times in increasingly confident handwriting.';

const MAX_CHARS = 200;

function main(): void {
  // Validate the raw constant, not a trimmed copy: the file must hold
  // exactly this line, so what is checked is what is written.
  const line = ONE_LINER;
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`one-liner must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("one-liner must be a single line");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file's bytes are exactly the judged text.
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  // Read back and confirm the written bytes are exactly the line.
  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    throw new Error("entry.txt does not match the one-liner");
  }
  console.log(`wrote ${line.length}-character one-liner to ${outPath}`);
  console.log(line);
}

main();
