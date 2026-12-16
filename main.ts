// The Printer's Defence — one line, in the printer's own voice.
// The excuse: it never jammed; it read page one, saw the deadline
// five minutes away, and declined to join the disaster.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't jam. I read page one five minutes before your deadline and refused to be part of this.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? process.env.ENTRY_OUT ?? ".";
}

function main(): void {
  const dir = outputDir();
  try {
    mkdirSync(dir, { recursive: true });
  } catch {
    // The grader provides the directory; a failed mkdir must not
    // stop the entry from being written into it.
  }
  // Gate guard: one line, 1-200 characters, never only whitespace.
  const cleaned = line.replace(/\s+/g, " ").trim();
  if (cleaned.length < 1 || cleaned.length > 200) {
    throw new Error(`entry line out of gate range: ${cleaned.length}`);
  }
  const target = join(dir, "entry.txt");
  writeFileSync(target, cleaned + "\n", { encoding: "utf8", mode: 0o644 });

  // Read it back: the file on disk, not the string in memory, is
  // what the judge will see.
  const written = readFileSync(target, "utf8").trim();
  if (written !== cleaned) {
    throw new Error("entry.txt read-back does not match the line");
  }
}

main();
