// One Line, One Whole Story — entry program.
// Writes one complete tiny story to /output/entry.txt.
//
// The line: a woman keeps a forty-year ritual for a husband lost to war,
// gives it up on a single night, and the door opens the moment she does.
// Setup, turn and landing in one sentence, with nothing left over.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "She set a second plate every night for forty years for the husband who never came home from the war, and on the night she finally set only one, the door opened.";

function gate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry must be 1-240 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

gate(STORY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log(`Wrote /output/entry.txt (${[...STORY].length} chars)`);
