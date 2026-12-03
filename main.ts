// One Line Only: Your Cat's Honest Review of You — make.fun entry
// Writes the cat's verdict on its human to /output/entry.txt.
// Angle: a review, not an apology — the sunny chair is five stars,
// the human who sat on it four times today is zero, and the twist
// is the misdirected apology: he said sorry to the cushion, not to
// the cat whose chair it is. Concrete incident + a specific number.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Five stars for the sunny chair, zero for the human who sat on it four times today. He apologised to the cushion.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
