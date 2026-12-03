// The Worst Excuse for Replying k to a Three-Paragraph Message — make.fun entry
//
// One line, one excuse: grandma reads three paragraphs over tea and
// answers with a single letter, because in her day one letter was a
// whole conversation. This program's only job is to write that excuse
// to entry.txt exactly as written, with nothing added and nothing cut.
// Output is byte-identical on every run: the same constant, no clock, no random input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";

const EXCUSE =
  "I showed my grandma your three paragraphs over tea, she nodded at every line, then took my phone and sent k, because in her day one letter was a whole conversation.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const payload = Buffer.from(EXCUSE, "utf8");
  writeFileSync(join(outDir, OUTPUT_FILE), payload);
}

main();
