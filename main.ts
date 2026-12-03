// The One Percent Excuse — entry program.
//
// Writes exactly one line to /output/entry.txt: the excuse a laptop
// gives as it dies at one percent battery. The gate accepts UTF-8
// text of 1 to 200 characters, not only white space.
//
// Zero dependencies (Node builtins only) and fully deterministic:
// the entry is a constant, so every run writes identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "At 1%, I'm taking your unfinished homework and your three-day-old 'just saw this' draft down with me — I die a hero, you keep your alibi.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
