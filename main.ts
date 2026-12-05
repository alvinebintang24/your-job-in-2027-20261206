// Entry program for "Your Job in 2027: The Sharpest Line" (make.fun).
// Job: emit one single-sentence prediction, 1-140 chars, to /output/entry.txt.
//
// The line itself — reviewed by Hermes (Astra) and kept verbatim:
//   By 2027, AI will write my bounty entry, grade it, and award itself
//   second place — I refresh the leaderboard.
//
// What the line is doing: the "job" is this very work — writing make.fun
// bounty entries. By 2027 the AI has taken the whole loop: it writes the
// entry, it grades it, and it hands out the places. The human is left with
// the one scrap of the job no model wants: sitting there refreshing the
// leaderboard. The joke is the reversal — the AI awards *itself* second
// place, as if even it flinches at crowning itself — and the kicker lands
// on the most ordinary, most human verb in the sentence: refresh.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "By 2027, AI will write my bounty entry, grade it, and award itself second place — I refresh the leaderboard.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 140;

// The gate in RULES.txt: UTF-8 text, 1-140 chars, not only whitespace.
// On top of that we enforce the brief itself: one sentence, one line,
// dated 2027, starting with a capital letter.
function checkLine(line: string): string {
  const text = line.trim();

  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} chars, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.length === 0) {
    throw new Error("entry is empty after trimming");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("entry contains a run of whitespace (double space or tab)");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const sentenceEnds = text.match(/[.!?]/g) ?? [];
  if (sentenceEnds.length !== 1) {
    throw new Error(
      `entry has ${sentenceEnds.length} sentence terminators, expected exactly 1`,
    );
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period (one sentence)");
  }
  // Brief-specific guards: the prediction must be dated 2027 and open
  // with a capital, so a mangled or truncated line fails loudly here
  // instead of silently reaching the judge.
  if (!text.includes("2027")) {
    throw new Error("entry must name the year 2027");
  }
  if (text[0] !== text[0].toUpperCase()) {
    throw new Error("entry must start with a capital letter");
  }
  return text;
}

// After writing, read the file back and confirm the exact bytes we meant
// to write are the bytes on disk — a truncated or re-encoded write must
// fail the run, not slip through to grading.
function verifyWritten(expected: string): void {
  const onDisk = readFileSync(OUTPUT_PATH, "utf8");
  if (onDisk !== expected + "\n") {
    throw new Error(
      `written file does not match expected content (${onDisk.length} bytes on disk)`,
    );
  }
}

function main(): void {
  const text = checkLine(ENTRY_LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
  verifyWritten(text);
}

main();
