import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one word for the boss: Octopus.
// Eight arms, zero boundaries — a tentacle in every project, every
// meeting, every decision, all at once. The word lands on its own:
// everyone who has worked for one knows the type instantly, in a
// kitchen, a warehouse, or an office.
const WORD = "Octopus";

// The gate allows 1 to 30 characters, no spaces, no explanation.
const MAX_WORD_CHARS = 30;

if (!/^[^\s]+$/.test(WORD) || WORD.length < 1 || WORD.length > MAX_WORD_CHARS) {
  throw new Error(`entry word must be a single word of 1-${MAX_WORD_CHARS} characters`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");
console.log(`wrote ${WORD} to ${outPath}`);
