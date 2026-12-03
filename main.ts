// One Line Only: Your Cat's Honest Review of You — make.fun entry
// Writes the cat's verdict on its human to /output/entry.txt.
// Angle: a review, not an apology — the warm laptop is five stars,
// the human sitting on it is zero. The bed is the cat's; the service is slow.
// The verdict comes first, the evidence second, the way a hotel review does.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Five stars for the warm laptop, zero for the human who keeps sitting on it. The bed is mine, the service is slow.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
