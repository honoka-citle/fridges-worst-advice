// Entry for make.fun "Your Fridge's Worst Advice".
//
// One line, at most 280 characters, of terrible advice from a smart
// fridge: confident, well-lit, and legally not a doctor. The fridge
// has opinions about the bulging yogurt, the 3 a.m. cheese, and the
// moral status of leftovers, and all of them are wrong.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The advice itself, delivered at 3 a.m. in a helpful tone.
const line =
  "Trust me, eat the yogurt — the lid is only bulging because it's excited to see you, and that smell is just it ageing like a fine, dangerous cheese.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical — the
// fridge's advice is terrible, but at least it is consistent.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
