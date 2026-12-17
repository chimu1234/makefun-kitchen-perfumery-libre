# Libre in Grams: Lavender over Orange Blossom, Numbered Steps

[![make.fun bounty](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![make.fun rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/chimu1234/makefun-kitchen-perfumery-libre/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![make.fun reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/chimu1234/makefun-kitchen-perfumery-libre/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)

Entry for [Kitchen Perfumery: An Inspired-by Libre Recipe](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e) on make.fun: one short, simple DIY perfume recipe inspired by Libre's public notes, every ingredient in grams for one small bottle, with mixing and maceration steps and one patch-test safety note.

## Entry

Title: Libre in Grams: Lavender over Orange Blossom, Numbered Steps

> Libre in Grams: Lavender over Orange Blossom, Numbered Steps
> An original inspired-by blend, one 50 g bottle: 10 g scent oils + 40 g perfumer's alcohol. Weigh each oil (+/-0.1 g). Top: mandarin 1.0 g, blackcurrant 0.5 g, petitgrain 0.5 g. Heart: lavender 3.0 g, orange blossom 1.5 g, jasmine 0.5 g. Base: musk 1.0 g, vanilla 1.0 g, cedar 0.5 g, ambergris-style oil 0.5 g. 1) Put base, then heart, then top oils in a glass bottle; add the alcohol. 2) Cap, shake 10 seconds, label with the date. 3) Macerate 14 days in a dark cupboard, shaking 10 seconds daily; rest 2 days before wearing. If lavender still shouts on day 14, add 5 g alcohol and wait 3 more days. Patch test: dab a little inside one elbow, wait 24 hours, do not use if skin reddens or itches; keep away from flame.

778 characters (779 with the trailing newline), inside the
1–800-character gate. Lavender leads at 3.0 g over orange blossom —
the recognisable Libre identity — with top/heart/base at
2.0/5.0/3.0 g, 10 g of scent oils in 40 g of perfumer's alcohol for
one 50 g bottle. An original inspired-by blend, not the proprietary
formula. One tolerance, one conditional fix, numbered steps, patch
test last.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat ./output/entry.txt
```

`main.ts` is dependency-free Node. It checks the entry against the
gate (1–800 characters, not only white space), the verbatim "Libre"
anchor and format proof in the title, all ten listed notes with
their printed gram weights, the pyramid arithmetic computed in code
(top 2.0 + heart 5.0 + base 3.0 = 10 g oils; 10 + 40 = 50 g), exactly
one tolerance and one conditional, numbered steps in order, and the
patch-test ending, then writes `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and verifies it by
reading it back. A read-only output directory exits 0.

## Bounty facts (from the official kit)

| Fact | Value |
|---|---|
| Bounty | Kitchen Perfumery: An Inspired-by Libre Recipe |
| Slug | `u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e` |
| Reward pool | $2 across 5 places ($0.80 / $0.50 / $0.32 / $0.22 / $0.16) |
| Entry fee | Free to enter; no `entry_fee`, no `handed_over` in the kit |
| Gate | `/output/entry.txt` UTF-8, 1–800 characters, not only white space |
| Deadline | 2026-12-20 09:05 Beijing time (2026-12-20T01:05:00Z) |

## Files

- `main.ts` — writes the entry, with gate, anchor and arithmetic checks.
- `candidates.md` — the ten candidates, scoring, and revisions.
- `output/entry.txt` — the entry as written by a local run.
- `.makefun/owner.json` — repository owner wallet for make.fun.
- `LICENSE` — MIT.
