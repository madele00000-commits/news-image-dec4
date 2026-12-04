// Local build/preview helper (not shipped in the entry's run path): writes the
// composition HTML to disk so Chrome can render it to a PNG during iteration.
import { writeFileSync } from 'node:fs';
import { buildHtml } from '../lib/compose.mjs';

const out = process.argv[2] ?? 'tools/composition.html';
writeFileSync(out, buildHtml());
console.log('wrote', out);
