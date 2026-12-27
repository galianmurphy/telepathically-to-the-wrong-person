// Entry: a one-line excuse for a late reply that a person
// would really send. The reply was composed perfectly, in
// the shower, where all perfect replies live, and then sent
// telepathically to entirely the wrong person. No links, no
// handles, no personal details, just the laugh.
// Writes /output/entry.txt (1-160 characters, one line).
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const scene = 'Sorry, I read this in the shower';
const effort = 'composed a perfect reply';
const mishap = 'and sent it telepathically to entirely the wrong person';

const line = `${scene}, ${effort}, ${mishap}.`;

if (line.includes('\n')) throw new Error('must be one line');
if ([...line].length < 1 || [...line].length > 160) {
  throw new Error('outside the 1-160 character gate');
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
