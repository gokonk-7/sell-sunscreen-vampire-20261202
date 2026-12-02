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

const ENTRY =
  "Dear vampire: the sun is not your enemy, it is just unfiltered. SPF 50 is the filter — buy it, walk out at noon, stay undead.";

mkdirSync("/output", { recursive: true });

// Exactly the line, no trailing newline, per the competition gate.
writeFileSync("/output/entry.txt", ENTRY, "utf8");
