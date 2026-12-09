// One Line, One Whole Story — entry program.
// Writes one complete tiny story to /output/entry.txt.
// Story: "He spent thirty years rehearsing the apology he would give his
// father, and at the funeral he learned his father had spent thirty years
// rehearsing one for him."
//   Setup: a son spends thirty years rehearsing an apology to his father.
//   Turn: at the funeral he learns his father was doing the same.
//   Landing: the apology neither man ever gave is the story — two lifetimes
//   of waiting, mirrored, and the reader feels the weight of both.
// The program self-checks the gate before writing: 1-240 characters,
// a single line, not only whitespace, so a typo can never ship an
// invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "He spent thirty years rehearsing the apology he would give his father, and at the funeral he learned his father had spent thirty years rehearsing one for him.";

if (STORY.length < 1 || STORY.length > 240) {
  throw new Error(`Story must be 1-240 characters, got ${STORY.length}`);
}
if (STORY.trim().length === 0 || STORY.includes("\n")) {
  throw new Error("Story must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log("Wrote /output/entry.txt:", JSON.stringify(STORY));
