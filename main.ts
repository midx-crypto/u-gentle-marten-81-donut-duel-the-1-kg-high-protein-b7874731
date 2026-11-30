// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry.
// A tiny deterministic Node program: writes one complete donut recipe
// for 1 kg of high-protein flour to /output/entry.txt.
// Node 22, stdlib only, no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Fluffy 1 kg High-Protein Donuts

Mix: 1000 g high-protein flour, 11 g instant yeast, 110 g sugar, 16 g salt, 3 eggs (about 150 g), 430 ml warm milk (35-40 C), 70 g soft butter.
Rest 25 min so the strong flour relaxes, then knead 10-12 min until smooth, stretchy and passing the windowpane test.
Proof 60-90 min in a warm place until doubled in size.
Roll 1.5 cm thick, cut rings, then proof 30-45 min until puffy and light.
Fry at 170-175 C, 60-90 s per side, until deep golden, crisp outside and pillowy inside. Drain on a rack.
Toppings: (1) vanilla glaze: 150 g icing sugar + 3 tbsp milk + 1 tsp vanilla, dip while warm. (2) cinnamon sugar: 100 g sugar + 2 tsp cinnamon, toss warm donuts until coated.
Tips: keep the oil steady at 170-175 C and fry a few at a time so donuts stay crisp, not greasy. Use fresh yeast and a warm proof so they rise fully; never over-proof or they collapse. Do not over-fry; cool on a rack and store airtight to stay soft for days.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate: UTF-8 text, 1 to 1000 characters, not only whitespace.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`entry length ${RECIPE.length} chars is outside the 1-1000 gate`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

// Completeness self-check: the judge requires all 7 ingredient amounts,
// timed knead/proof/fry steps, two toppings and three tips. Fail loudly
// rather than submit a recipe that lost a required part in an edit.
const REQUIRED = [
  "1000 g high-protein flour", "instant yeast", "sugar", "salt", "eggs",
  "milk", "butter", "knead 10-12 min", "Proof 60-90 min", "proof 30-45 min",
  "Fry at 170-175 C", "vanilla glaze", "cinnamon sugar",
  "not greasy", "rise fully", "stay soft",
];
for (const part of REQUIRED) {
  if (!RECIPE.includes(part)) {
    throw new Error(`recipe is missing required part: ${part}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${outPath} (${RECIPE.length} chars)`);
