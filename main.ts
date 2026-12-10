// Boost X entry (Node 22, standard library only): the entry is the four
// quote posts on X listed in POSTS.json, not the code. This program only
// hands that list to the grader: it reads POSTS.json from the repository
// root, checks it holds 1 to 4 post addresses, and writes it unchanged
// to /output/POSTS.json, then exits 0. The house reads the posts' counts
// from X itself; nothing this program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf-8');
const data = JSON.parse(raw);
if (!data || !Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 post addresses');
  process.exit(1);
}
for (const post of data.posts) {
  if (typeof post !== 'string' || !post.startsWith('https://x.com/')) {
    console.error(`Not an X post address: ${post}`);
    process.exit(1);
  }
}
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
