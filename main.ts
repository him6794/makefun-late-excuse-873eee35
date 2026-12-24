import { writeFileSync, mkdirSync } from 'node:fs';

// One line: the funniest excuse for being late to work. Gate: at most 200 characters.
const LINE =
  'My alarm snoozed itself into a coma, my coffee resigned, and my car took the scenic route through a time zone — I am late, but I have excellent excuses and zero regrets.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
