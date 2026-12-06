[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/Richat1801/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2-entry/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/Richat1801/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2-entry/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

# One Line, No Mercy: Roast Your Codebase

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2): one line, no more than 180 characters, that roasts a messy codebase with real wit — a specific flaw, named and landed as a joke on the first read.

## The line

> You committed node_modules, an .env with live keys, and a file literally named final_FINAL_v2_REAL.js — the repo is a crime scene with a confession attached.

157 characters, one line. Three concrete, instantly recognizable sins — a committed node_modules, live keys in a checked-in .env, and the eternal final_FINAL_v2 file — stacked before the turn: the repo is not just messy, it is a crime scene, and the evidence was helpfully confessed to in the commit itself.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) holds a bank of 8 original candidate lines, scores each against the judge's five published criteria in order (specific mess, joke lands, real flaw, tightness, clean read), and writes only the winner to `/output/entry.txt` — byte-identical on every run, no clock, no randomness, no network.

```sh
node main.ts
cat /output/entry.txt
```
