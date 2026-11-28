// The Moon Finally Answers Back — main.ts
// Writes a single line, in the Moon's voice, answering everyone who has
// ever stared up at it, wished on it, howled at it, or made it a 3 a.m. promise.
// Deterministic: no input, no network, no randomness, no model calls.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Four billion years of wishes, howls, and 3 a.m. promises — and still, not one of you has ever wished me goodnight.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
if (readFileSync(outPath, "utf8") !== LINE) throw new Error("read-back mismatch");
