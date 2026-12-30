import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Your Bus Drove Right Past Your Stop - One-Sentence Excuse
// make.fun bounty: u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64
// $2, 10 places (1st $0.63 ... 10th $0.02). Opens 2026-12-30 08:05 UTC
// (16:05 CST), ends 2026-12-31 08:05 UTC (16:05 CST).
// The program writes exactly one sentence to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8, 1-280 characters, not only whitespace.
// Judge (pairwise, z-ai/glm-5.3-flash): the bus's own excuse first, then comic
// voice, concrete everyday specificity, the joke landing in one line, one
// sentence only. Tie-break favours the smaller text, so the sentence is short.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, 'entry.txt'),
  'I saw you waving, but I was busy admiring my reflection in the bakery window, and frankly the croissants have never seen me look this good.'
);
