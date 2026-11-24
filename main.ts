// The Cat's Clipboard — make.fun entry for
// "The One-Line Cat Joke That Lands" (u-aldy998-the-one-line-cat-joke-that-lands-a7b18262).
//
// Writes exactly one joke about cats — a single line, under 200 characters,
// nothing else — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only. No trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke. Chosen after drafting three candidates and judging them pairwise
// against the published judge brief (setup + turn first, laugh out loud on
// first read, fresh angle over a worn pun, no padding, retellable same day).
// This one won: the performance-review angle is fresh, "reading his mind" is
// the second emotional beat after the turn, and it is short and retellable.
const JOKE =
  "My cat gave me a performance review: great at opening cans, needs improvement at reading his mind.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Gate: exactly one line, 1-199 characters, not only whitespace.
  if (JOKE.length < 1 || JOKE.length > 199) {
    fail(`joke must be 1-199 characters, got ${JOKE.length}`);
  }
  if (JOKE.trim().length === 0) {
    fail("joke must not be only whitespace");
  }
  if (JOKE.includes("\n") || JOKE.includes("\r")) {
    fail("joke must be exactly one line");
  }
  // Criterion 1 of the judge brief: the joke must be about cats.
  if (!/\bcat\b/i.test(JOKE)) {
    fail("joke must be about cats");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is the joke and nothing else.
  writeFileSync(outPath, JOKE, "utf8");

  // Read back and verify byte for byte.
  const back = readFileSync(outPath, "utf8");
  if (back !== JOKE) {
    fail("read-back mismatch: entry.txt does not match the joke byte for byte");
  }

  console.log(`wrote ${outPath} (${JOKE.length} characters)`);
}

main();
