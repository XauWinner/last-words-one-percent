import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — the battery's final line, spoken at 1%.
// Deterministic: no input, no network, no clock, no randomness.
// Gate: /output/entry.txt must be 1-200 UTF-8 chars; this line is 87.
const LINE =
  "I stretched 1% into twenty minutes and you spent them all scrolling. This one's on you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
