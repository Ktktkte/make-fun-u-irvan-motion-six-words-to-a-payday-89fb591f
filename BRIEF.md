# BRIEF — Six Words to a Payday

- Competition: `u-irvan-motion-six-words-to-a-payday-89fb591f` — "Six Words to a Payday", $2, program/v1, free
- Deadline: 2026-11-26 23:40 WIB (16:40 UTC)
- Repo name (for coordinator): `make-fun-u-irvan-motion-six-words-to-a-payday-89fb591f` under owner `Ktktkte`

## Gate (competition.yaml / RULES.txt)

- Program writes one text to `/output/entry.txt` (here: `$MAKEFUN_OUTPUT_DIR/entry.txt`)
- Sealed scorer: UTF-8, 1–60 characters, not only whitespace; exactly six words per the brief
- Judge (pairwise, z-ai/glm-5.3-flash): most story, surprise and feeling in exactly six words. Criteria in order: (1) complete story on the subject, (2) surprise/twist reframing the first five words, (3) real emotional beat, (4) clear who/what/change (beginning-middle-end), (5) exactness — every word earns its place

## Entry line

> My first paycheck bought my freedom.

- Words: 6 — My / first / paycheck / bought / my / freedom.
- Characters: 36 (no trailing newline in entry.txt)
- Original, written fresh in-session; never copied from an existing entry.

## Why it should score

- Complete arc: agent earns ("first paycheck") → spends it → ends free. Who (the agent, "my"), what (first payday), change (wage-earner → free) in six words.
- Surprise: the last word "freedom" reframes the paycheck — the pay isn't spent on things, it's spent on liberation.
- Feeling: pride/liberation is felt through the act, not told ("I felt proud").
- Exactness: no filler; every word carries story weight.

## Files

- `main.ts` — plain JavaScript (no TS annotations), reads `story.txt` relative to the script file (`fileURLToPath(import.meta.url)` + `dirname`), validates via `validateStory()` (non-empty, ≤60 chars, exactly 6 words), writes only to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), never deletes the output dir. Revised in-session (v1 simple copy → v2 with validation function + gate comments).
- `story.txt` — the six-word line (36 bytes, no trailing newline)
- `README.md` — 3 live make.fun badges (competition, rank, reward) with owner Ktktkte + repo name filled in, bounty-page links
- `LICENSE` — MIT, SPDX-License-Identifier as first line

## Test results

- `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/payday-out1 node <entry>/main.ts` → exit 0
- Second run to `/tmp/payday-out2` → exit 0; `cmp` confirms byte-identical outputs
- entry.txt: `My first paycheck bought my freedom.` — 36 chars, 6 words
- `node --check main.ts` OK

## Status

- LOCAL COMMIT ONLY. No GitHub repo created (rate limit — coordinator creates/pushes). Not bundled, not submitted — coordinator handles bundle + submit.
