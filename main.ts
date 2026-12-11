import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry is this one line; main.ts only writes it to entry.txt.
const EXCUSE =
  "It works on my machine because Chrome still caches the /login page we deleted in 2022; at 9:02 a.m. our CEO, Priya, opened the demo in Incognito and met our actual product.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
