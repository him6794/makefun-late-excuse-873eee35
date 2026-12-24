import { writeFileSync, mkdirSync } from 'node:fs';

// One line: the funniest excuse for being late to work. Gate: at most 200 characters.
const LINE =
  'My alarm clock filed for early retirement, my coffee unionized, and my car decided the highway was a scenic detour — I am 40 minutes late and legally distinct from a person now.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
