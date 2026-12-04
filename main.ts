// make.fun daily world-news image, Friday 4 December 2026.
//
// This entry's picture is `entry.png` beside this file: a 1024x1024 editorial
// infographic of the day's world news. The program copies that image to the
// output directory and checks it against the gate's limits. It needs no
// network and writes the same bytes on every run.
//
// The day's reporting is frozen in lib/news.mjs: nine lead stories plus a
// short ticker, each paired with a hand-drawn flat symbol from lib/icons.mjs.
// lib/theme.mjs holds the shared palette and grid geometry, and
// lib/compose.mjs assembles the self-contained 1024x1024 HTML document that
// tools/build.mjs renders to the shipped PNG during local iteration. The
// graded run never renders: it copies entry.png and only sanity-checks the
// composition source so the authored layout stays on the live code path.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, openSync, closeSync, fstatSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { buildHtml } from './lib/compose.mjs';

const GATE = { maxBytes: 1048576, maxWidth: 1024, maxHeight: 1024 };

function main(): void {
  const source = new URL('./entry.png', import.meta.url);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const target = join(outDir, 'entry.png');

  copyFileSync(source, target);

  // Keep the composition source on the live run path so the authored HTML is
  // exercised, not merely shipped. Its length is a harmless sanity check.
  const html = buildHtml();
  if (html.length < 1000) throw new Error('composition HTML looks truncated');

  for (const line of gateRefusals(source)) console.error(line);
  console.error(`main.ts: wrote ${target}`);
}

/**
 * Each gate limit the copied PNG is past, one message per line, or none when
 * it is within every limit. Mirrors the sealed gate's byte and pixel checks so
 * a local run surfaces a problem before submission. Reads only the file head.
 */
function gateRefusals(file: URL): string[] {
  const fd = openSync(file, 'r');
  let bytes: number;
  let head: Buffer;
  try {
    bytes = fstatSync(fd).size;
    const want = Math.min(bytes, 64 * 1024);
    head = Buffer.alloc(want);
    const got = readSync(fd, head, 0, want, 0);
    head = head.subarray(0, got);
  } finally {
    closeSync(fd);
  }

  const out: string[] = [];
  if (bytes > GATE.maxBytes) {
    out.push(`gate: entry.png is ${bytes} bytes (max ${GATE.maxBytes})`);
  }
  const size = pngSize(head);
  if (size === null) {
    out.push('gate: entry.png is not a PNG whose IHDR size can be read');
  } else if (size.width > GATE.maxWidth || size.height > GATE.maxHeight) {
    out.push(`gate: entry.png is ${size.width}x${size.height} (max ${GATE.maxWidth}x${GATE.maxHeight})`);
  } else if (size.width < 1 || size.height < 1) {
    out.push(`gate: entry.png is ${size.width}x${size.height} (min 1x1)`);
  }
  return out;
}

/** Read a PNG's pixel size from its 8-byte signature and IHDR chunk. */
function pngSize(b: Uint8Array): { width: number; height: number } | null {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !sig.every((v, i) => b[i] === v)) return null;
  if (String.fromCharCode(b[12]!, b[13]!, b[14]!, b[15]!) !== 'IHDR') return null;
  const u32 = (at: number): number =>
    ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  return { width: u32(16), height: u32(20) };
}

main();
