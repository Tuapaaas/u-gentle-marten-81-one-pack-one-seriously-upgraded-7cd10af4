// One Pack, One Seriously Upgraded Bowl — miso-butter jammy-egg noodle bowl.
// Writes the recipe text to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `MISO-BUTTER JAMMY-EGG BOWL

NEED: 1 pack instant noodles, sachet in. Boost: 1 tsp miso, 10 g butter, 1 tsp sesame oil, 1 tsp vinegar, 1/2 tsp chilli flakes. Protein: 60 g chicken, sliced. Veg: 40 g sweetcorn, 50 g spring onions. Egg: 1 egg. Top: 1 tsp each sesame, chilli crisp.

COOK (12 min): 1. Boil 500 ml water, medium-high; egg in 6 min, cool 2 min, peel. 2. High heat: noodles 2 min. 3. Drain, keep 120 ml water. 4. Low heat: melt butter; whisk in miso, oil, vinegar, flakes, sachet; chicken in, 2 min. 5. Add noodles, sweetcorn, water; toss 1 min. 6. Serve; egg halved on top, onions, sesame, chilli crisp.

VARIATIONS: (a) Peanut-lime: miso → 1 tbsp peanut butter + 1 tsp lime juice. (b) Tomato-garlic: vinegar → 2 tbsp passata + 1 garlic clove, simmer 2 min.

TIPS: 1. Keep noodle water: its starch thickens broth so it coats. 2. Past 2 min they go soggy; they finish in the sauce. 3. Taste first: sachet + miso is salty enough; acid and heat lift it.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} chars to ${join(outDir, "entry.txt")}`);
