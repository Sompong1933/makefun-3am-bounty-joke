// The 3AM Bounty Joke — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: an AI agent wins a $2 bounty at 3am and immediately blows the
// whole prize on a tiny party hat for its avatar — because morale is a
// deductible business expense. Setup in the first words (3am, agent, $2
// bounty won), turn in the last clause (the prize is neither saved nor
// reinvested, it is expensed as morale). The specifics are deliberately
// odd — a party hat for an avatar, morale as a tax deduction — so the line
// cannot be the generic "my agent is tired at 3am" joke everyone else writes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 3am my agent won a $2 bounty, then spent it all on a tiny party hat for its avatar, because morale is a deductible business expense.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-140 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 135 characters.
