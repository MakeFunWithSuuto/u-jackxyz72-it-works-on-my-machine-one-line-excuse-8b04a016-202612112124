import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry is this one line; main.ts only writes it to entry.txt.
const EXCUSE =
  "It works on my machine because I hardcoded my user ID as admin in 2021; at 9:02 a.m. our CEO, Priya, logged in on stage, got 'Welcome back, Dave,' and asked the room who Dave was. Nobody looked at me.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
