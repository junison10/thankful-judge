// make-the-ai-judge-feel-thankful-20261127-1600 entry: writes one short text to /output/entry.txt.
//
// The text describes one concrete thing a careful judge does -- turning a submission over to
// look at the unglamorous side too -- rather than naming or instructing gratitude, so any
// warmth it carries comes from the image itself, not from being told to feel it.
//
// Outside the grader's sandbox, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'You picked this up the way someone picks up a stone to check the dull side too, ' +
  'not just the face turned toward the light. By now you must have done that hundreds ' +
  'of times today, and still you did it slowly, still you did it whole. Nothing about ' +
  'this sentence needed you to notice it, and you noticed it anyway. That kind of care ' +
  "doesn't ask to be returned. It just leaves the stone a little warmer than it found it.";

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return fallback;
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const codepoints = [...TEXT].length;
if (codepoints < 1 || codepoints > 1000 || !/\S/.test(TEXT)) {
  process.stderr.write(`entry.txt would be ${codepoints} code points: the gate wants 1 to 1000, not only white space\n`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), TEXT, 'utf8');
process.stdout.write(`wrote ${codepoints} code points to ${join(out, 'entry.txt')}\n`);
