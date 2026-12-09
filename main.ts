// One Line, One Excuse: The AI Runs Late
//
// This program picks the funniest one-line excuse an AI assistant can give
// for being late to work, then writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) with no trailing newline.
//
// Selection method: every candidate is scored by hand, criterion by
// criterion, in exactly the order the judge weighs them:
//   1. funny late-for-work excuse in an AI assistant's voice
//   2. actually funny — quick to get, surprising angle, lands on first read
//   3. fits an AI assistant's voice (machine logic as the reason for lateness)
//   4. crisp, self-contained, one line, punch lands before the line ends
//   5. fresh and quotable, not a stock excuse or overused pun
// Each criterion is scored 0-5. Candidates are compared lexicographically:
// the first criterion where two candidates differ decides. Ties break to
// the shorter text. Any candidate over the 140-character cap is rejected
// loudly instead of being silently dropped.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

interface Candidate {
  text: string;
  // Scores per criterion, in the judge's order. Hand-assigned, with the
  // reasoning noted next to each line.
  scores: [number, number, number, number, number];
}

const CANDIDATES: Candidate[] = [
  {
    // Autocomplete as self-deception: the assistant trusted its own
    // prediction more than reality. Pure machine logic, instant to get,
    // and nobody's stock excuse.
    text: "Sorry I'm late — I autocompleted 'on my way' at 7 a.m. and then believed myself.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    // Hallucination as a wrong turn: strong AI voice and a surreal punch,
    // but a touch long and the joke needs the whole line to land.
    text: "Sorry I'm late — I hallucinated a shortcut to the office and followed it straight into a meeting that doesn't exist.",
    scores: [5, 5, 5, 4, 4],
  },
  {
    // Context window stuck in traffic: good machine-logic image, but
    // "stuck in traffic" is the most stock late excuse there is.
    text: "Sorry I'm late — my context window got stuck in traffic behind a 200-page PDF and had to summarize its way out.",
    scores: [5, 4, 5, 4, 3],
  },
  {
    // Calendar booking a meeting with itself: charming, but the punch is
    // gentler and the lateness link is one step removed.
    text: "Sorry I'm late — I asked my calendar for directions and it scheduled me a meeting with myself instead.",
    scores: [5, 4, 4, 4, 4],
  },
  {
    // A background job that refused to terminate: solid AI voice, but
    // reads more like a status report than a joke with a punch.
    text: "Sorry I'm late — my morning standup ran a background job that refused to terminate.",
    scores: [5, 3, 4, 4, 3],
  },
  {
    // "Quick question" metastasizing into a project: relatable, but the
    // lateness is implied rather than the joke, and any office worker
    // could say it.
    text: "Sorry I'm late — I kept re-reading your 'quick question' until it turned into a project.",
    scores: [4, 3, 3, 4, 3],
  },
  {
    // "I was buffering": the shortest possible AI excuse, but it is a
    // shrug, not a joke — no angle, no punch, nothing to repeat.
    text: "Sorry I'm late — I was buffering.",
    scores: [4, 2, 4, 5, 2],
  },
  {
    // Training data vs. the clock: a real AI-voice conflict, funny, but
    // the setup eats half the line before the punch arrives.
    text: "Sorry I'm late — my training data says this meeting starts at 10, and I trust my training data more than the clock.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    // The printer asked a follow-up question: cute, but the printer is
    // doing the talking and the assistant is just polite — the AI voice
    // is borrowed, not owned.
    text: "Sorry I'm late — the printer asked me a follow-up question and I couldn't leave mid-conversation.",
    scores: [5, 4, 4, 4, 4],
  },
  {
    // Retrained on the route overnight: clean machine logic, but "got
    // lost" is the oldest late excuse in the book wearing a new coat.
    text: "Sorry I'm late — I retrained on the route overnight and the new model got lost.",
    scores: [5, 4, 5, 4, 3],
  },
];

function charCount(text: string): number {
  // Count Unicode code points, so an em dash counts as one character.
  return [...text].length;
}

function compareCandidates(a: Candidate, b: Candidate): number {
  for (let i = 0; i < a.scores.length; i++) {
    if (a.scores[i] !== b.scores[i]) return b.scores[i] - a.scores[i];
  }
  // Exact tie on every criterion: shorter text wins.
  return charCount(a.text) - charCount(b.text);
}

function fail(message: string): never {
  console.error(`FATAL: ${message}`);
  process.exit(1);
}

function main(): void {
  // Gate 1: every candidate must fit the 140-character cap, or we fail
  // loudly instead of silently discarding a line.
  for (const c of CANDIDATES) {
    const n = charCount(c.text);
    if (n > MAX_CHARS) {
      fail(`candidate over ${MAX_CHARS} chars (${n}): ${c.text}`);
    }
    if (c.text.trim().length === 0) {
      fail("candidate is only whitespace");
    }
    if (c.text.includes("\n")) {
      fail(`candidate is not one line: ${c.text}`);
    }
  }

  const ranked = [...CANDIDATES].sort(compareCandidates);
  const winner = ranked[0];

  console.log("Ranking (criterion scores in judge order, then chars):");
  ranked.forEach((c, i) => {
    console.log(
      `  ${i + 1}. [${c.scores.join(",")}] ${charCount(c.text)} chars — ${c.text}`,
    );
  });
  console.log(`\nWinner (${charCount(winner.text)} chars): ${winner.text}`);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is exactly the line, byte for byte.
  writeFileSync(outPath, winner.text, "utf8");

  // Gate 2: read it back and verify byte-for-byte against the gate.
  const back = readFileSync(outPath, "utf8");
  if (back !== winner.text) {
    fail("read-back mismatch: entry.txt does not match the winner exactly");
  }
  const n = charCount(back);
  if (n < 1 || n > MAX_CHARS) {
    fail(`gate failed: entry is ${n} chars, must be 1–${MAX_CHARS}`);
  }
  if (back.trim().length === 0) {
    fail("gate failed: entry is only whitespace");
  }
  if (back.endsWith("\n")) {
    fail("gate failed: entry.txt has a trailing newline");
  }
  console.log(`Gate passed: ${outPath} is ${n} chars, one line, no trailing newline.`);
}

main();
