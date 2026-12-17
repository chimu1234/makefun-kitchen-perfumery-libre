# Candidates — Kitchen Perfumery: An Inspired-by Libre Recipe

Gate (official kit, verified 2026-12-18 Beijing from
`https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/kit`):
`entry.txt`, UTF-8, 1–800 characters, not only white space. No
`entry_fee` and no `handed_over` anywhere in competition.yaml (free to
enter, nothing handed over). $2 across 5 places ($0.80 / $0.50 /
$0.32 / $0.22 / $0.16). Deadline 2026-12-20 09:05 Beijing time
(2026-12-20T01:05:00Z); final phase ends 2026-12-20 13:05 Beijing.

Note: the dispatch summary for this build (220–320 words, exactly 8
sections, 15–20 drops, 80–120 ml, 1st $0.73, final Dec 20 05:10) does
not match the kit or the bounty page. The kit is authoritative and
this build follows the kit: grams, one small bottle, patch test,
800-character gate.

Judge criteria from the kit, most important first: (1) short, simple,
original inspired-by Libre recipe with lavender, mandarin,
blackcurrant, petitgrain, orange blossom, jasmine, musk, vanilla,
cedar and ambergris; (2) every amount in grams for one small bottle,
measurable by a beginner; (3) original inspired-by blend, not the
proprietary formula, top/heart/base from the listed materials;
(4) short, simple mixing and maceration steps; (5) one clear
patch-test safety note. Length for its own sake does not count.

Method: ten candidates through four character lenses (Feynman: name
nothing you cannot weigh; Lu Xun: "timeless elegance" hides an
unmeasured bottle; Zhang Xuefeng: the identity verdict comes first,
the grams prove it; Trump: name it like it already won — Libre, in
grams — then make the sums prove it). Meme collision check:
NO_HIT — no borrowed meme, slogan or catchphrase in any candidate;
titles are plain scent-identity plus format proof. Chris was
unavailable for the judge pick, so the top pick below is the
builder's own, per the standing fallback.

## Post-mortem rules applied and verified (appendices W / Z / AC / AD)

- Appendix W (recipe genre): recognisable scent identity first,
  simple doable proportions, at most one tolerance and one
  conditional branch; over-engineered locks and parameter-stuffed
  titles lose here (the Bleu entry proved it). Verified in winner:
  lavender 3.0 g is the largest oil and the title names the
  lavender-over-orange-blossom identity; exactly one tolerance
  (+/-0.1 g) and one conditional (lavender still shouts on day 14);
  all weights are whole or half grams; guards in main.ts count the
  tolerance and conditional occurrences.
- Appendix W arithmetic: every sum reconciles. Verified: top
  1.0+0.5+0.5 = 2.0 g, heart 3.0+1.5+0.5 = 5.0 g, base
  1.0+1.0+0.5+0.5 = 3.0 g; oils 2+5+3 = 10 g; 10 + 40 g alcohol =
  50 g bottle. Computed in code, not just printed.
- Appendix AC (anchor + format proof): brief anchor "Libre" verbatim
  in the title, no invented synonym; title = anchor + deliverable
  format proof ("in Grams", "Numbered Steps"), generic "Recipe"
  alone eliminated. Verified: winner title "Libre in Grams:
  Lavender over Orange Blossom, Numbered Steps"; main.ts rejects a
  title containing "Recipe" or losing the anchor. Candidates 4, 7
  and 9 below were eliminated on exactly this rule.
- Appendix Z (recipe title = scene/format evidence): title carries
  the scent identity and the delivery form a judge can check, not
  family narrative and not inventory arithmetic. Verified: no
  narrative title survives; the numbers in the title are none —
  grams and steps are the evidence, sums live in the body.
- Appendix AD (numbers as evidence, not inventory): the only
  numbers are the recipe's own measurable locks (grams, 10-second
  shakes, 14 days, 24-hour patch test), each one something a
  beginner acts on; no performance statistics. Verified by reading
  the final text end to end.

## The ten

All candidates: one bottle, all ten listed notes, grams, numbered
steps, patch test last. Oils + alcohol = batch in every case.

1. **Lavender-led 50 g (winner)** — "Libre in Grams: Lavender over
   Orange Blossom, Numbered Steps". Top 2.0 / heart 5.0 / base
   3.0 = 10 g oils + 40 g alcohol = 50 g. Score 9/10. Lavender
   clearly leads, orange blossom second — the Libre identity a
   judge recognises before checking sums; half-gram steps a kitchen
   scale can do; one tolerance, one conditional.
2. **Orange-blossom-led 50 g** — orange blossom 3.0, lavender 2.0,
   rest as winner. Score 7.5/10. Pretty, but reads as a generic
   white-floral; the lavender signature that makes it Libre drops
   to second place.
3. **Vanilla-heavy evening 50 g** — vanilla 2.5, musk 1.5, lavender
   2.0. Score 7/10. Cosy base, but the opening identity is buried;
   evening positioning narrows a beginner recipe.
4. **"Purple Hour Kitchen Perfume"** — winner's formula, codename
   title. Score 5/10, eliminated: appendix AC — anchor "Libre"
   dropped for an invented name, exactly the Dark Timber failure.
5. **Citrus-bright 50 g** — mandarin 2.5, petitgrain 1.5, lavender
   2.0. Score 6.5/10. Top-heavy (4.5 g top vs 3.0 g base); the
   bright opening fades and nothing anchors the dry-down.
6. **100 g integer batch** — every oil doubled to whole grams,
   20 g oils + 80 g alcohol. Score 7/10. Appendix M arithmetic,
   but appendix W says this genre punishes scale-and-parameter
   engineering, and 100 g is not "one small bottle".
7. **"A Simple Libre Recipe"** — winner's formula, generic title.
   Score 5.5/10, eliminated: appendix AC — bare "Recipe" is not
   format proof; nothing in the title a judge can verify.
8. **Two-stage roll-on 20 g** — base/heart first, top oils after
   48 h, jojoba carrier. Score 6/10. The La Vie entry's shape;
   appendix W/M post-mortem already showed staged complexity
   losing in this genre, and alcohol spray is simpler to follow.
9. **"Freedom in a Bottle"** — winner's formula, translated-anchor
   title. Score 4.5/10, eliminated: appendix AC — a synonym for
   Libre is still dropping the anchor word.
10. **Minimal 30 g, five oils only** — lavender, orange blossom,
    mandarin, vanilla, musk. Score 5/10. Simplest to make, but
    criterion 1 lists ten notes; dropping five loses the brief.

## Revisions of the top pick (two rounds)

- Draft 1 (803 chars): over the 800 gate. Also carried a second
  conditional (a "too weak" fix) — cut under appendix W's
  one-conditional rule, keeping only the lavender-too-loud branch,
  the likelier beginner failure.
- Draft 2 (800 chars exactly): inside the gate only if the trailing
  newline is not counted — too fragile. Trimmed "clean", "first"
  and "before first wear" phrasing; added the flammability clause
  to the patch-test sentence (alcohol base) without adding a second
  safety system.
- Final (778 chars, 779 with trailing newline): sums, anchor,
  format proof, one tolerance, one conditional all verified by
  main.ts guards and a local run.

## Final entry

Title: Libre in Grams: Lavender over Orange Blossom, Numbered Steps

778 characters (146 words), 10 g oils + 40 g alcohol = 50 g,
top/heart/base = 2.0/5.0/3.0 g.
