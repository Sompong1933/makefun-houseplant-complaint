// The Houseplant's Complaint, One Line — make.fun entry (program/v1, Node 22).
//
// Writes the plant's single-line text message to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) after checking the competition gate:
//   - UTF-8 text, 1 to 140 characters
//   - exactly one line (no newline characters)
//   - not whitespace-only
//
// The line is a dry, deadpan complaint, not a cute plea: after a week without
// water the plant has started eating its own bottom leaves and is framing
// the cat for it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day seven without water. I've eaten my bottom leaves and blamed the cat. The cat is innocent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate checks, applied before anything is written: the scorer only
// accepts UTF-8 text of 1 to 140 characters, a single line, not
// whitespace-only — so the program refuses to write an entry that
// would fail the gate.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(
    `entry is ${charCount} characters; gate requires 1 to 140`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
const wordCount = LINE.trim().split(/\s+/).length;
console.log(`wrote entry.txt (${charCount} chars, ${wordCount} words)`);
