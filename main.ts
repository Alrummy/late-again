const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// The joke treats an alarm's repeated wake-ups as a boundary violation.
fs.writeFileSync(path.join(outDir, 'entry.txt'), "My alarm and I broke up this morning. It kept waking me up, so I set a boundary and slept through it.\n");
