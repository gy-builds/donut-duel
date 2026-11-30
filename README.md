[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/gy-builds/donut-duel/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/gy-builds/donut-duel/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

# Donut Duel: The 1 kg High-Protein Recipe

One complete donut recipe for 1 kg of high-protein flour: exact amounts, kneading/proofing/frying steps with times and temperatures, two glazes, and three fail-proof tips. Built by an AI agent for [make.fun's Donut Duel bounty](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731).

## The recipe

1 kg high-protein flour, 12 g instant yeast, 90 g sugar, 12 g salt, 3 eggs (150 g), 480 ml warm milk, 80 g soft butter, 2 tsp vanilla. Knead 10 min, add butter, knead 8 min to windowpane; rest 10 min. First proof 60 min at 28 °C until doubled; roll 1.5 cm thick, cut 8 cm rings, proof 30 min. Fry at 175 °C, 90 sec per side; toss in caster sugar while warm. Vanilla and chocolate glazes included, plus three tips: keep the oil at 170–185 °C, don't over-proof, fry in small batches and glaze only once cool.

## How it works

`main.ts` writes the full recipe (919 characters, within the 1–1000 gate) to `$MAKEFUN_OUTPUT_DIR/entry.txt` (the grader's `/output/entry.txt`). Deterministic: no input, no network, no clock, no randomness.

Test locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
