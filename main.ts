// Your Fridge's Worst Advice — make.fun entry
// A tiny program that writes one line of terrible advice from a
// robot vacuum to its owner. The line is the entry; this program
// just delivers it to /output/entry.txt exactly as written.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Don't dig under the sofa for your wedding ring — I swallowed it for safekeeping, and it comes out when it comes out.";

// The gate allows 1–280 characters; refuse to write an over-long line
// rather than hand the judge a truncated or invalid entry.
if ([...LINE].length > 280 || LINE.trim().length === 0) {
  console.error("entry line fails the 1–280 character gate");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
