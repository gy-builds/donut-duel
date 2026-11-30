// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry.
// Writes one complete donut recipe (919 characters) to /output/entry.txt.
// Deterministic: no input, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1kg High-Protein Donuts (makes ~24)
Flour 1000g high-protein, yeast 12g instant, sugar 90g, salt 12g, eggs 3 (150g), milk 480ml warm, butter 80g soft, vanilla 2 tsp.
Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 10 min. Add butter; knead 8 min to a smooth dough that passes the windowpane test. Rest 10 min.
First proof 60 min at 28°C until doubled. Roll 1.5cm thick, cut 8cm rings, proof 30 min until puffy.
Fry in oil at 175°C, 90 sec per side, until deep golden. Drain on a rack; toss in 100g caster sugar while warm.
Glazes: (1) Vanilla: 150g icing sugar + 3 tbsp milk + 1 tsp vanilla. (2) Chocolate: 120g dark chocolate melted + 30g butter + 1 tbsp golden syrup.
Tips: 1. Oil below 170°C = greasy, above 185°C = raw inside — use a thermometer. 2. Don't over-proof: dough should spring back slowly when poked. 3. Fry in small batches so the oil stays hot; cool fully before glazing or it slides off.`;

// Self-check against the gate: entry.txt must be 1-1000 characters.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe must be 1-1000 characters, got ${RECIPE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
