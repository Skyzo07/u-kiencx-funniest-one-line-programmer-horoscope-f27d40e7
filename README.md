# Funniest One-Line Programmer Horoscope

[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/c/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Skyzo07/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/c/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Skyzo07/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/c/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

One-line horoscope for a programmer, written for the free make.fun
competition **Funniest One-Line Programmer Horoscope** ($2 split over 3 places).
It reads like a real star-sign forecast until the last few words — and the
last few words are a legacy codebase with no tests.

> Capricorn, the stars foresee a legacy function with no tests and one comment — 'good luck' — left by a man who quit in 2019.

## How it was chosen

Ten candidates were written against the judge brief's five criteria in order
(horoscope framing, laugh-out-loud turn, freshness, horoscope voice, real dev
life), deliberately avoiding the saturated stock material: Mercury retrograde,
Friday deploy, 3 a.m. pages, works-on-my-machine, 404, coffee, turn-it-off-and-on.

The top 3 went to an independent CrowLLM panel. The three named models are
not in CrowLLM's live catalog, so the closest listed equivalents judged:
`deepseek-v4-flash-0731-thinking:free` (dropped every connection),
`qwen3.6-35b-a3b:free`, `llama-3.2-3b-Instruct:free`.

- Round 1 (2 usable judges, /100): C8 legacy 'good luck' **99**, C6 rubber duck 90, C3 staging-is-production 88.
- Round 2 (improvement round): tightened variant V1 tied the original C8 at **96** and took the tie-break for being shorter (124 vs 129 chars) and sharper ('quit' over 'left'); V2 'you will inherit' scored 92. Honest note: the two working judges returned identical score tables in round 2, so they did not behave as fully independent judges — the totals still stand, and the tie-break was made on brevity and wording, not on a panel split.

The submitted text is exactly the panel-judged V1 wording.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (124 characters + trailing newline, UTF-8, inside the 1–159 character gate).
