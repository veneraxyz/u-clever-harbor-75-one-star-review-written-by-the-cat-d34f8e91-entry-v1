import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star. My employee replaced my lap with a laptop. The chair is mine now. He may keep the keyboard.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
