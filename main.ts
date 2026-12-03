// Entry for "The Houseplant's Complaint, One Line" (Node 22, standard library
// only): writes the plant's single text message to /output/entry.txt, where
// the gate reads it. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The line itself: a deadpan accusation in the plant's own voice, fifteen
// words, strongest word last.
const LINE =
  "I've been dropping leaves on your pillow all week. That wasn't affection. That was evidence.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');

// No trailing newline: the gate counts characters, and the text is the line
// exactly as it would land on the owner's phone.
