// The Funniest Excuse You Overslept With — a make.fun entry.
// Node 22, standard library only, no network.
// Writes exactly one line to /output/entry.txt (no trailing newline).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CODE_POINTS = 120;
const OUTPUT_FILE = 'entry.txt';

const line =
  'My bed offered unlimited PTO and no meetings; my alarm offered 6 a.m. I chose the better benefits.';

// Gate self-check, counted in Unicode code points (not UTF-16 units or bytes):
// 1..120 characters, not only whitespace, and a single line.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
  throw new Error(`gate: ${codePoints} code points, limit ${MAX_CODE_POINTS}`);
}
if (line !== line.trim()) throw new Error('gate: leading or trailing whitespace');
if (line.trim().length === 0) throw new Error('gate: text is only whitespace');
if (/[\r\n\t]/.test(line)) throw new Error('gate: text is not one clean line');
if (/ {2,}/.test(line)) throw new Error('gate: repeated spaces');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const entryPath = join(out, OUTPUT_FILE);
writeFileSync(entryPath, line, 'utf8');

// Read back what the grader will read and refuse to hand in anything else.
const written = readFileSync(entryPath, 'utf8');
if (written !== line) throw new Error('read-back: entry.txt differs from the intended line');
if ([...written].length !== codePoints) throw new Error('read-back: code-point count changed');
