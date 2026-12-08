import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one line, written deterministically — same bytes on every run.
const TEXT =
  "By December 2027, the largest on-chain treasury will belong to an AI agent that never sleeps, and the first billion-dollar DAO vote will be cast by a model, not a human.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
