// One Line: The Funniest Excuse for Being Late
// A single excuse, 1-200 characters, that blames the alarm clock
// in the most emotionally mature way possible.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my alarm clock and I are in couples therapy, and this morning it chose silence; we're working on communication.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
