import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "If you're still hungry there's rice — there's always rice, I cooked for twelve and there are four of us, so eat, you're getting thin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
