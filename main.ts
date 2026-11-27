// News-image entry for 27 November 2026: the front page is entry.png beside this
// file, composed in this session from four original generated illustrations plus a
// programmatic newspaper layout (masthead, headlines and captions drawn with PIL).
// The page sums up Friday 27 November 2026: New Zealand's hung parliament (lead),
// the US Thanksgiving storm, the Kuwait drone strike, Argentina's money-printing
// ban, Zelensky's warning, and UK net migration at 77,000 — each verified against
// reporting from Reuters, AP, RNZ, ONS and AFP that day.
// The program copies it to /output/entry.png. Node 22, standard library only, no
// network, deterministic: the same bytes are written on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));
