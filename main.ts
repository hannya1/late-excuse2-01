// Late excuse entry for make.fun: one sentence, 1-160 characters.
// The joke: a real, sayable excuse (toddler chaos) with a fresh twist —
// the shoe is not lost, it is being held hostage for a second breakfast.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my toddler took my left shoe hostage and demanded a second breakfast as ransom.";

// Gate guard: the sealed scorer only accepts 1-160 characters of
// non-whitespace UTF-8, and the judge wants a single sentence.
const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}
if (!line.trim() || /[.!?]\s+\S/.test(line)) {
  throw new Error("entry must be one non-empty sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
