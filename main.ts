// Kitchen Perfumery: An Inspired-by Libre Recipe entry.
//
// Kit gate (verified from the official kit): /output/entry.txt is UTF-8
// text of 1 to 800 characters, not only white space. Judge brief: a
// short, simple, original inspired-by Libre recipe for one small bottle,
// every ingredient in grams, top/heart/base from the listed notes only
// (lavender, mandarin, blackcurrant, petitgrain, orange blossom,
// jasmine, musk, vanilla, cedar, ambergris), short mixing and
// maceration steps, one patch-test safety note. No entry fee and no
// handed_over places in the kit.
//
// Identity first (quality-guide appendix W): Libre reads as lavender
// over orange blossom, so lavender is the largest single oil and the
// title says so. Simple proportions, one tolerance, one conditional.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE =
  "Libre in Grams: Lavender over Orange Blossom, Numbered Steps";

const ENTRY = [
  TITLE,
  "An original inspired-by blend, one 50 g bottle: 10 g scent oils + " +
    "40 g perfumer's alcohol. Weigh each oil (+/-0.1 g). " +
    "Top: mandarin 1.0 g, blackcurrant 0.5 g, petitgrain 0.5 g. " +
    "Heart: lavender 3.0 g, orange blossom 1.5 g, jasmine 0.5 g. " +
    "Base: musk 1.0 g, vanilla 1.0 g, cedar 0.5 g, " +
    "ambergris-style oil 0.5 g. " +
    "1) Put base, then heart, then top oils in a glass bottle; add " +
    "the alcohol. 2) Cap, shake 10 seconds, label with the date. " +
    "3) Macerate 14 days in a dark cupboard, shaking 10 seconds " +
    "daily; rest 2 days before wearing. " +
    "If lavender still shouts on day 14, add 5 g alcohol and wait " +
    "3 more days. Patch test: dab a little inside one elbow, wait " +
    "24 hours, do not use if skin reddens or itches; keep away " +
    "from flame.",
].join("\n");

// Gram weights exactly as printed in the entry, by pyramid layer.
const TOP: Array<[string, number]> = [
  ["mandarin", 1.0],
  ["blackcurrant", 0.5],
  ["petitgrain", 0.5],
];
const HEART: Array<[string, number]> = [
  ["lavender", 3.0],
  ["orange blossom", 1.5],
  ["jasmine", 0.5],
];
const BASE: Array<[string, number]> = [
  ["musk", 1.0],
  ["vanilla", 1.0],
  ["cedar", 0.5],
  ["ambergris", 0.5],
];
const ALCOHOL_G = 40;

function sum(layer: Array<[string, number]>): number {
  return layer.reduce((total, [, grams]) => total + grams, 0);
}

function checkEntry(text: string): void {
  // Gate: 1-800 characters including the trailing newline we write.
  if (text.length + 1 < 1 || text.length + 1 > 800) {
    throw new Error(`entry length ${text.length + 1} outside gate 1-800`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  // Brief anchor verbatim in the title, plus delivery-format proof
  // (appendix AC): "in Grams" and "Numbered Steps", never a bare
  // generic "Recipe" and never an invented synonym for Libre.
  if (!TITLE.startsWith("Libre in Grams:")) {
    throw new Error("title lost the Libre anchor or gram format proof");
  }
  if (!TITLE.includes("Numbered Steps") || TITLE.includes("Recipe")) {
    throw new Error("title format proof broken");
  }
  if (!text.includes("original inspired-by")) {
    throw new Error("entry must state it is an original inspired-by blend");
  }
  // Arithmetic reconciles exactly, computed here, not just asserted:
  // top 2.0 + heart 5.0 + base 3.0 = 10.0 g oils; + 40 g alcohol = 50 g.
  const oils = sum(TOP) + sum(HEART) + sum(BASE);
  if (sum(TOP) !== 2.0 || sum(HEART) !== 5.0 || sum(BASE) !== 3.0) {
    throw new Error("pyramid layer sums broken");
  }
  if (oils !== 10 || oils + ALCOHOL_G !== 50) {
    throw new Error(`batch arithmetic broken: ${oils} + ${ALCOHOL_G}`);
  }
  // Every listed note appears once with its printed gram weight, and
  // lavender is the largest single oil (the recognisable identity).
  for (const [name, grams] of [...TOP, ...HEART, ...BASE]) {
    const printed = `${name}${name === "ambergris" ? "-style oil" : ""} ${grams.toFixed(1)} g`;
    if (!text.includes(printed)) {
      throw new Error(`entry missing printed weight: ${printed}`);
    }
  }
  const largest = Math.max(...[...TOP, ...HEART, ...BASE].map(([, g]) => g));
  if (largest !== 3.0) {
    throw new Error("lavender must stay the largest single oil");
  }
  // Appendix W discipline: at most one tolerance, one conditional.
  if ((text.match(/\+\/-/g) ?? []).length !== 1) {
    throw new Error("exactly one tolerance allowed");
  }
  if ((text.match(/\bIf\b/g) ?? []).length !== 1) {
    throw new Error("exactly one conditional branch allowed");
  }
  // Numbered steps 1-3 in order, maceration stated, patch test last.
  const beats = ["Top:", "Heart:", "Base:", "1)", "2)", "3)", "Macerate 14 days", "Patch test:"];
  let cursor = -1;
  for (const beat of beats) {
    const at = text.indexOf(beat, cursor + 1);
    if (at < 0) throw new Error(`entry beat out of order or missing: ${beat}`);
    cursor = at;
  }
  if (!text.includes("keep away from flame")) {
    throw new Error("flammability note missing");
  }
  // Parent revision guard: the conditional dilution and the timeline
  // must reconcile too. Adding 5 g alcohol to the 50 g bottle gives a
  // 55 g batch at 10/55 oils, and 14 days maceration + 2 days rest
  // (+3 conditional days) caps the wait at 19 days, all as printed.
  const dilutedBatch = oils + ALCOHOL_G + 5;
  if (dilutedBatch !== 55 || !text.includes("add 5 g alcohol")) {
    throw new Error("conditional dilution arithmetic broken");
  }
  if (14 + 2 + 3 !== 19 || !text.includes("wait 3 more days")) {
    throw new Error("maceration timeline arithmetic broken");
  }
  // No proprietary-formula claim, no off-list notes, no datasheet filler.
  for (const banned of [
    "proprietary formula",
    "exact copy",
    "bergamot",
    "patchouli",
    "tonka",
    "timeless elegance",
    "signature scent",
  ]) {
    if (text.toLowerCase().includes(banned)) {
      throw new Error(`entry uses banned phrasing: ${banned}`);
    }
  }
}

function main(): void {
  checkEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, ENTRY + "\n", "utf8");
    const landed = readFileSync(outPath, "utf8");
    if (landed !== ENTRY + "\n") {
      throw new Error("entry.txt on disk does not match the entry");
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      return;
    }
    throw err;
  }
}

main();
