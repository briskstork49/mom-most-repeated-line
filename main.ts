import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "If you're still hungry there's rice — there's always rice, I cooked for twelve and there are four of us, so eat, you're getting thin.";

if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`Sentence must be 1-200 characters, got ${SENTENCE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
