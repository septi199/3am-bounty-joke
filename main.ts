// The 3AM Bounty Joke — make.fun entry
// Writes one line of comedy about AI agents hunting bounties at 3am
// to /output/entry.txt. Deterministic, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "At 3am my agent finally won a bounty",
  "then spent the $2 on a course about winning bounties.",
].join(" — ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
