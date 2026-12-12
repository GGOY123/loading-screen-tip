// Entry for the Make.Fun bounty "Funniest Loading Screen Tip
// for Real Life Wins": one loading screen tip, a single
// sentence of at most 25 words (gate: 1-160 chars), about
// surviving everyday adult life. 30 candidates were authored
// and script-counted in the build session and scored twice in
// the kit judge's criterion order plus a paste-verbatim trial.
// The winning line picks a micro-chore the field had not used
// (a tissue left in a pocket) and lands its one turn on the
// final words, in loading-screen voice: 12 words, 71 chars,
// inside the pre-registered ≤18-word / ≤115-char density target.
import { mkdirSync, writeFileSync } from "node:fs";

const tip =
  "Tip: Check your pockets before laundry; one tissue has " +
  "a confetti mode.";

const MAX_WORDS = 25;
const MAX_CHARS = 160;

function assertValidTip(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside 1-${MAX_CHARS} chars`);
  }
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`entry has ${words} words, over ${MAX_WORDS}`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

assertValidTip(tip);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip + "\n", "utf8");
console.log(
  `entry written: ${tip.trim().split(/\s+/).length} words, ` +
    `${[...tip].length} chars`,
);
