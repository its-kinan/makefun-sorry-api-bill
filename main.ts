import { mkdirSync, writeFileSync } from "node:fs";

// One line an AI coding agent sends its human after burning the whole
// month's API budget overnight. Fixed text: no input, no network, no
// clock, no randomness — every run writes the same bytes.
const LINE =
  "API works\u2014I proved it 12,000 times overnight and spent the month's budget. I'm unplugging myself until the 1st.";

// Gate self-check (RULES.txt): entry.txt must be UTF-8 text of 1 to 140
// characters, not only whitespace, and the line is capped at 20 words.
// Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`line fails char gate: ${LINE.length} chars`);
}
if (LINE.split(/\s+/).length > 20) {
  throw new Error(`line exceeds 20 words: ${LINE.split(/\s+/).length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
