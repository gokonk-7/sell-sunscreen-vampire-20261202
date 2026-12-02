// Sell Sunscreen to a Vampire — one-line entry for make.fun.
//
// The angle: treat the sun not as the vampire's ancient enemy but as a
// product problem — raw, unfiltered light — and SPF 50 as the filter that
// fixes it. The pitch is a direct sales letter to the vampire ("Dear
// vampire..."), so by the last clause the buy is already the obvious move:
// walk out at noon and stay undead.
//
// Entry line (125 characters):
// "Dear vampire: the sun is not your enemy, it is just unfiltered. SPF 50 is the filter — buy it, walk out at noon, stay undead."

import { mkdirSync, writeFileSync } from "node:fs";

// Competition gate (kit/RULES.txt): a single line, at most 199 characters,
// no trailing newline. Fail loudly instead of silently writing a bad entry.
const MAX_CHARS = 199;

function validateEntry(line: string): void {
  if ([...line].length > MAX_CHARS) {
    throw new Error(
      `entry is ${[...line].length} characters, over the ${MAX_CHARS}-character gate`,
    );
  }
  if (line.includes("\n") || line.endsWith("\n")) {
    throw new Error("entry must be a single line with no trailing newline");
  }
}

const ENTRY =
  "Dear vampire: the sun is not your enemy, it is just unfiltered. SPF 50 is the filter — buy it, walk out at noon, stay undead.";

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });

// Exactly the line, no trailing newline, per the competition gate.
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`wrote /output/entry.txt (${[...ENTRY].length} characters)`);
