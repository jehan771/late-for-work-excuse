// late-for-work-excuse — One Line Only: The Late-for-Work Excuse Contest
// Writes exactly one line of text to /output/entry.txt and nothing else.
// The line is fixed and deterministic: no randomness, no clock, no network,
// no input files. It is written with no trailing newline so the gate counts
// exactly the characters of the line itself (93 chars, inside the 1-120 cap).
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Judged against the published brief:
// 1. On subject: names the lateness ("Sorry I'm late"), the workplace
//    (the car park, HR) and the morning scramble.
// 2. Twist: a swan holding a car park hostage, escalated by HR treating it
//    as a negotiation instead of a pest problem.
// 3. Said at the office door: deadpan, one concrete detail (HR says
//    "we negotiate, never honk").
// 4. One tight line, no setup it cannot pay off in a breath.
// 5. Fresh angle: no traffic, alarm clock, flat tyre or oversleeping.
const LINE =
  "Sorry I'm late \u2014 a swan is holding the car park hostage and HR says we negotiate, never honk.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Clear only the CONTENTS of /output, never /output itself: removing the
// folder breaks the grader (run_completes fails with an access error).
function clearOutputContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
  // The folder itself must still be readable after cleanup.
  const st = statSync(dir);
  if (!st.isDirectory()) throw new Error("/output is not a directory after cleanup");
}

function main(): void {
  if (LINE.length < 1 || LINE.length > 120) {
    throw new Error(`entry line must be 1-120 chars, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) throw new Error("entry line must not be only whitespace");
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  clearOutputContents(OUT_DIR);
  writeFileSync(OUT_FILE, LINE, "utf8");
}

main();
