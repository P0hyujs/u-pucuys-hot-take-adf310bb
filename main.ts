// Hot Take — u-pucuys-hot-take-adf310bb
// One line (1-199 chars): the most controversial but true take on AI coding
// agents. Writes entry.txt to $MAKEFUN_OUTPUT_DIR (default ./out).
//
// Chosen line (verified 111 chars, 1 sentence, gate 1-199): it attacks the
// "10x senior" myth and lands the real-world consequence — juniors shipping
// sophisticated-looking code beyond their ability to debug. Runner-ups:
// code-review rubber-stamping, "what code should exist is the entire job",
// agent-written tests that pass and prove nothing, "legacy code on day one".

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "AI coding agents did not make seniors 10x faster; they made juniors write senior-looking code nobody can debug.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
const text = ENTRY.trim();

// Gate self-check: 1-199 characters, not only whitespace.
if (text.length < 1 || text.length > 199) {
  throw new Error(`entry length ${text.length} outside gate 1-199`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`wrote entry.txt (${text.length} chars) to ${outDir}`);
