// The Microwave's Best Excuse — entry program.
//
// The program writes a single one-line excuse, spoken by the microwave
// itself, to /output/entry.txt. One sentence, no hashtag, no stage
// direction: the heating element called in sick, the turntable kept
// working, and the food came out cold anyway.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The line, in the microwave's own voice: a deadpan workplace excuse
// that names both halves of the premise — no heat, still spinning.
const EXCUSE =
  "My heating element called in sick today, but the turntable never misses a shift.";

function main(): void {
  const line = EXCUSE.trim();
  if (line.length === 0 || line.length > 280) {
    throw new Error(`entry line must be 1-280 characters, got ${line.length}`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(join(OUTPUT_PATH), line + "\n", "utf8");
}

main();
