// Where the GPS Finally Gives Up — make.fun entry
// The program writes one line to /output/entry.txt: the thing a GPS says
// out loud at the moment it gives up on the driver. No args, no env,
// no dependencies; honours MAKEFUN_OUTPUT_DIR, defaults to /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You have ignored 14 turns. I am no longer your navigator. I am a witness.";

// Gate self-check: the sealed scorer requires /output/entry.txt to be
// UTF-8 text of 1 to 200 characters, not only white space.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${LINE.length} characters)`);
