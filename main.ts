// The Houseplant's Complaint, One Line — make.fun entry.
// Writes one text message from a houseplant to its owner after a week
// without water, to /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Seven days, no water, and you've walked past me fourteen times pretending I'm furniture.";

// The bounty caps the line at 140 characters and 20 words; enforce both
// here so a future edit to LINE can never silently produce an invalid entry.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${LINE.length} chars, exceeds ${MAX_CHARS}-char limit`,
  );
}
const wordCount = LINE.trim().split(/\s+/).length;
if (wordCount > MAX_WORDS) {
  throw new Error(
    `entry line is ${wordCount} words, exceeds ${MAX_WORDS}-word limit`,
  );
}

// Joke mechanics: the line is a deadpan accusation, not a plea. "Fourteen
// times" is a specific, counted grievance — the plant has been keeping
// score — and "pretending I'm furniture" lands the insult on the owner:
// the neglect was not an accident, it was a choice to look away. The
// strongest word, "furniture", closes the line.
const content = LINE.trim();
if (content.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", content, "utf8");
