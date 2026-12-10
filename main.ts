// Your Session Has Expired: The One-Line Version That Hurts
// Writes exactly one painful, funny "session expired" line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = "/output/entry.txt";

const LINE =
  "Your session expired mid-submit — log in again, refill the entire form, and try to remember which password variation you used this time.";

function main(): void {
  // Contract guard: exactly one line, 1-199 characters, no stray newlines.
  if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 199) {
    throw new Error(`line violates the one-line contract (${LINE.length} chars)`);
  }
  mkdirSync(dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, LINE + "\n", "utf8");
}

main();
