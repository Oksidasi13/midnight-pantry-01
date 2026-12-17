import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `CRISPY RICE, TUNA & CHILLI-CRISP BOWL
Serves 1 · 10 min · one pan

You need:
200g cold leftover rice (1 heaped cup)
1 x 95g tin tuna in oil
80g frozen peas (1/2 cup)
1 egg
1 tsp soy sauce, 1 tsp rice vinegar, 1/2 tsp sugar
2 tsp chilli crisp, plus extra
1 spring onion, sliced (optional)

Method:
1. Drain tuna, saving 1 tbsp oil. Heat it in a non-stick pan over medium-high.
2. Press rice in one even layer. Leave undisturbed 3 min, until underside is deep gold and crackly.
3. Scatter peas on top, cover 1 min to thaw, then fold once.
4. Push rice aside. Scramble the egg in the gap 30 sec, then fold through with the tuna, keeping flakes big.
5. Pour over mixed soy, vinegar and sugar. Toss 20 sec, off heat; spoon on chilli crisp and spring onion.

Pro tip: Cold day-old rice crisps; warm rice steams. Fresh rice? Spread it thin on a plate and chill 10 min — and break up clumps with wet fingers before frying.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
