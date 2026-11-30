// Donut Duel entry: writes one complete donut recipe to entry.txt.
//
// The recipe is built on exactly 1 kg of high-protein flour, with exact
// amounts for every ingredient, timed kneading/proofing/frying steps, two
// glaze variations, and three fail-proof tips. The text is fixed, so every
// run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE_LINES = [
  "Pillow Donuts — 1 kg strong flour",
  "",
  "DOUGH: 1000g strong bread flour (13% protein); 14g instant yeast;",
  "120g sugar; 3 eggs (150g); 480ml milk at 38°C; 100g soft butter; 18g salt.",
  "",
  "1. Mix flour, yeast, sugar, salt; add milk and eggs, stir to a shaggy",
  "dough. Rest 20 min (autolyse) for full hydration.",
  "2. Knead 8 min. Work in butter in 3 parts; knead 6-8 min more, smooth,",
  "elastic, windowpane-thin.",
  "3. Cover, rise 60-75 min at 26°C, doubled.",
  "4. Roll 1.5 cm thick, cut 8 cm rings; proof on floured parchment",
  "30-40 min, till puffy.",
  "5. Fry at 170-175°C, 60-75 sec a side, deep golden; drain on a rack.",
  "",
  "GLAZE A vanilla: whisk 200g icing sugar + 3 tbsp milk + 1 tsp vanilla;",
  "dip warm.",
  "GLAZE B chocolate: melt 150g dark chocolate + 1 tbsp butter; dip, sprinkle.",
  "",
  "TIPS: 1) No grease: oil at 175°C, few at a time — the crust seals before",
  "it drinks oil. 2) Full rise: proof till a fingertip dent springs back",
  "slowly, or rings fry dense. 3) Stays soft: cool on a rack, not paper;",
  "glaze warm to keep them moist.",
];

function buildEntryText(): string {
  return RECIPE_LINES.join("\n");
}

// The gate: UTF-8 text of 1 to 1000 characters, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
}

function main(): void {
  const text = buildEntryText();
  checkGate(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
