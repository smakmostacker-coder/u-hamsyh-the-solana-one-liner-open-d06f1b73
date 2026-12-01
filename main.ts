// The Solana One-Liner Open — entry program (Node 22, stdlib only).
// Validates the one-liner and writes it verbatim to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Solana settles a payment in under a second for less than a cent — the checkout line finally moves as fast as you do.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

function fail(message: string): never {
  throw new Error(`entry invalid: ${message}`);
}

const line = ENTRY;

// The gate: 1-200 characters, not only whitespace, single line.
if (line.length === 0) fail("empty");
if (line.trim().length === 0) fail("only whitespace");
if (line !== line.trim()) fail("leading or trailing whitespace");
if (line.length > MAX_CHARS) fail(`too long: ${line.length} > ${MAX_CHARS}`);
if (/[\r\n]/.test(line)) fail("must be a single line");

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");

// Read back and confirm the file holds the line byte for byte.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== line) fail("read-back mismatch");
console.log(`wrote ${line.length} characters to ${OUTPUT_PATH}`);
