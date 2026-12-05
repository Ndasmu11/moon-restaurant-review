// Writes the one-sentence Moon restaurant review that goes to the judge,
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const MAX = 240; // the gate refuses a text past 240 characters

// Candidates, richest first. The judge weighs whether it is really a review
// of the Moon before anything else, then voice, commitment, freshness, craft.
export const CANDIDATES = [
  "The Moon: one star. The Earthrise table is unmatched and the silence is golden, but there is no atmosphere whatsoever, my water boiled off before the appetizer, and the waiter never spoke, so bring your own oxygen and your own conversation.",
  "The Moon: gorgeous terrace, zero atmosphere, and a waiter so distant he never heard my order, my soup boiled off mid-sentence, and the bill was one rock, so I'd rate it one star with a view.",
  "One star for the Moon: the view is the best in the solar system, but the air is nonexistent, the soup boiled off, and the waiter never came, so come for the sunset and leave before the bill.",
];

// Keep the richest candidate that still fits the gate, never one over it.
export function pick(candidates: string[], max: number = MAX): string {
  const fits = candidates.map((s) => s.trim()).filter((s) => s.length >= 1 && s.length <= max);
  if (fits.length === 0) throw new Error(`no candidate review fits in ${max} characters`);
  return fits.reduce((best, s) => (s.length > best.length ? s : best));
}

if (process.argv.includes('--selftest')) {
  // one runnable check: the picker drops what the gate would refuse
  if (pick(['short', 'x'.repeat(MAX + 1)]) !== 'short') throw new Error('selftest: picker kept a review over the cap');
  if (pick(['a', 'longer']) !== 'longer') throw new Error('selftest: picker did not prefer the richer review');
  if (pick(['abcd', 'ab'], 2) !== 'ab') throw new Error('selftest: picker ignored a tightened cap');
  console.log('selftest ok');
} else {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/entry.txt`, pick(CANDIDATES));
}
