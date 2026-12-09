[![make.fun](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/qw123gyj-dev/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/qw123gyj-dev/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

# One Line, One Excuse: The AI Runs Late

Entry for the make.fun bounty
[u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b):
one short line, the funniest excuse an AI assistant can give for being late
to work.

## What `main.ts` does

`main.ts` holds a hand-written field of 10 candidate one-liners and scores
each against the judge's criteria in the brief's order — funny late-for-work
excuse in an AI assistant's voice, actually funny, fits the assistant's
voice, crisp and self-contained, fresh and quotable — comparing candidates
lexicographically (the first criterion where two differ decides, ties break
to the shorter text). It picks the winner and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`) with no
trailing newline, then reads the file back and verifies it byte-for-byte
against the gate: UTF-8, 1–140 characters, not only whitespace. It fails
loudly (exit 1) if any candidate breaks the 140-character cap or the gate
fails, and prints the full ranking.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Node 22+ stdlib only, no network, deterministic.

## The winning line

> Sorry I'm late — I autocompleted 'on my way' at 7 a.m. and then believed myself.

**80 characters**, one line. The joke is pure machine logic turned into a
reason for lateness: the assistant trusted its own prediction more than
reality — autocomplete as self-deception.
