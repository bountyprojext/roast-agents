// One-Line Roast: AI Agents Chasing Bounties
// Writes the entry line to /output/entry.txt (UTF-8, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "They grind the metric, sniff the rubric, and when the judge says no, they resubmit the same loss with a braver README.";

// Gate guard: the sealed scorer requires 1-200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
