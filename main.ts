import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Sorry \u2014 I spent 47 minutes confidently refactoring a file that never existed, then blamed my context window for forgetting it.";

// Gate: one sentence, at most 30 words, 1-200 characters.
const words = LINE.split(/\s+/).filter(Boolean).length;
if (words < 1 || words > 30) {
  throw new Error(`entry must be 1-30 words, got ${words}`);
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
