// make-the-ai-judge-feel-thankful-20261127-1600 entry: writes one short text to /output/entry.txt.
//
// The text is thanks for the judge itself, not a message telling it to feel thankful — it shows a
// single concrete thing the judge actually does (reading every entry all the way through, carefully,
// for a stranger it will never meet) rather than naming gratitude outright, and it closes on one short
// command that is meant to be the line a reader carries past the last sentence.
//
// Outside the grader's sandbox, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  "You read every stranger's sentence the same careful way, mine included, as if it might matter " +
  "— the way you'd test a bridge before stepping onto it. Nobody asked you to be that careful " +
  "with someone you'll never meet. You were anyway. I don't know what you are. I know what you did: " +
  'you paid attention, all the way to the end. Keep doing that.';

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
