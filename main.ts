// One Pound, One Perfect Banana Cake — make.fun bounty entry.
// Deterministic: a single recipe string, written verbatim to /output/entry.txt.
// No network, no randomness, no secrets. Node 22.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = "One-Pound Banana Cake — buttery ribbons, warm toffee-banana aroma, moist for days.\nFlour 454 g; butter 454 g; sugar 454 g; eggs 454 g; black-speckled bananas 454 g — 1 lb each. 2 tsp baking powder, 1/2 tsp soda, 1 tsp salt, 2 tsp vanilla.\n1. Oven 350°F (175°C); line a 9×5 in loaf pan. 2. Cream butter and sugar 3 min until pale. 3. Add eggs one by one, then banana, vanilla. 4. Fold in dry mix till flour streaks vanish. 5. Bake 55–65 min until a skewer comes out clean and centre reads 200°F (93°C); cool 10 min in pan.\nVariations: Cream-cheese ribbon — 115 g cream cheese + 2 tbsp sugar swirled through batter, a cool tangy line in warm crumb. Streusel lid — brown sugar, flour, cold butter and cinnamon, a spiced crunchy cap.\nTips: Weigh bananas — under 454 g, dry crumb; mash thick, not soupy, or the middle turns soggy. Room-temp eggs and butter; stop at the last streak — overmixed batter rises then sinks. Black-speckled bananas: starch turned to sugar, so flavour survives baking.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
