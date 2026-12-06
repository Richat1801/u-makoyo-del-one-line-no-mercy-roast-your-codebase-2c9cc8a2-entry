// One Line, No Mercy: Roast Your Codebase
// Deterministic entry program (Node 22, stdlib only, no network, no clock,
// no randomness). Holds a bank of 8 original candidate roasts, scores each
// against the judge's five published criteria in their published order, and
// writes only the winner to /output/entry.txt.
//
// Judge criteria, most important first:
//   1. Roasts a messy codebase in a single line built on a specific mess a
//      developer would recognize.
//   2. Lands the joke: a sharp turn, an exact detail or an unexpected
//      comparison that is funny on a first read.
//   3. Names a real, specific flaw of the project instead of a vague insult.
//   4. Keeps every word working in one line under 180 characters, no filler
//      and no second sentence.
//   5. Reads cleanly on the page: clear phrasing, controlled punctuation,
//      no setup the reader has to decode.
//
// Scores are 0-5 per criterion, weighted 3/3/2/1/1 in the judge's order.
// Ties break toward the shorter text, then the earlier candidate, so the
// result is fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

type Scores = [number, number, number, number, number];

interface Candidate {
  text: string;
  // [specific mess, joke lands, real flaw, tightness, clean read]
  scores: Scores;
}

const CANDIDATES: Candidate[] = [
  {
    text: "The README says 'just run npm install', which is technically true if you also sacrifice a weekend and downgrade Node to a version from 2019.",
    scores: [4, 3, 4, 4, 4],
  },
  {
    text: "This codebase has 312 TODOs, none of them ever done, and one that just says 'TODO: fix this' above a function called doStuff().",
    scores: [5, 3, 5, 3, 4],
  },
  {
    text: "Your utils.js is 4,000 lines long, which is less a helper file and more a landfill with an import statement.",
    scores: [4, 4, 4, 5, 5],
  },
  {
    text: "The git log is just 'fix', 'fix fix', 'pls work', 'IT WORKS DO NOT TOUCH' — the commit history of a man negotiating with his own code.",
    scores: [5, 5, 4, 4, 4],
  },
  {
    text: "There's a function called handleData that is 800 lines long and handles nothing, least of all data.",
    scores: [4, 3, 4, 5, 5],
  },
  {
    text: "You committed node_modules, an .env with live keys, and a file literally named final_FINAL_v2_REAL.js — the repo is a crime scene with a confession attached.",
    scores: [5, 5, 5, 4, 4],
  },
  {
    text: "The only test in the repo is called test1, it asserts true equals true, and it still fails on CI.",
    scores: [4, 5, 4, 5, 5],
  },
  {
    text: "Every file in this repo starts with a comment apologizing for the file, and honestly, the comments are the best-written code in here.",
    scores: [4, 4, 3, 3, 4],
  },
];

const WEIGHTS: Scores = [3, 3, 2, 1, 1];
const MAX_CHARS = 180;

function total(scores: Scores): number {
  let sum = 0;
  for (let i = 0; i < 5; i++) sum += scores[i] * WEIGHTS[i];
  return sum;
}

// Guard: every candidate must be a single line inside the gate limit,
// and every score must be a 0-5 integer, so a typo in the table fails
// loudly here instead of silently skewing the ranking.
for (const c of CANDIDATES) {
  if (c.text.includes("\n") || c.text.trim().length === 0) {
    throw new Error("candidate is not a single non-blank line");
  }
  if ([...c.text].length > MAX_CHARS) {
    throw new Error(`candidate over ${MAX_CHARS} chars: ${c.text}`);
  }
  for (const s of c.scores) {
    if (!Number.isInteger(s) || s < 0 || s > 5) {
      throw new Error(`score out of range 0-5 for candidate: ${c.text}`);
    }
  }
}

let best = CANDIDATES[0];
let bestScore = total(best.scores);
for (let i = 1; i < CANDIDATES.length; i++) {
  const candidate = CANDIDATES[i];
  const score = total(candidate.scores);
  const shorter = [...candidate.text].length < [...best.text].length;
  if (score > bestScore || (score === bestScore && shorter)) {
    best = candidate;
    bestScore = score;
  }
}

// Final gate check on the winner itself, mirroring the sealed scorer:
// UTF-8 text, 1 to 180 characters, not only white space, one line.
const winnerChars = [...best.text].length;
if (
  winnerChars < 1 ||
  winnerChars > MAX_CHARS ||
  best.text.trim().length === 0 ||
  best.text.includes("\n")
) {
  throw new Error("winning line fails the entry gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
