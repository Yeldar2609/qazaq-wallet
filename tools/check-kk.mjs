// Validates values-kk/strings.xml against values/strings.xml:
// well-formed resource entries, every translatable name present, identical placeholders per string.
import { readFileSync } from 'node:fs';

const [enPath, kkPath] = process.argv.slice(2);
const en = readFileSync(enPath, 'utf8'), kk = readFileSync(kkPath, 'utf8');
const entries = (s) => new Map([...s.matchAll(/<(string|plurals)\b[^>]*name="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)]
  .filter((m) => !/translatable="false"/.test(m[0])).map((m) => [m[2], m[3]]));
const ph = (t) => (t.match(/%(\d+\$)?[sdf]|\\n/g) || []).sort().join(' ');
const E = entries(en), K = entries(kk);
let missing = [], badPh = [], cyr = 0;
for (const [name, text] of E) {
  if (!K.has(name)) { missing.push(name); continue; }
  if (ph(text) !== ph(K.get(name))) badPh.push(name);
  if (/[\u0400-\u04FF]/.test(K.get(name))) cyr++;
}
const opens = (kk.match(/<(string|plurals)[\s>]/g) || []).length, closes = (kk.match(/<\/(string|plurals)>/g) || []).length;
const unescaped = [...K].filter(([, t]) => /(^|[^\\])'/.test(t.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, ''))).map(([n]) => n);
console.log(JSON.stringify({ english: E.size, kazakh: K.size, missing: missing.length, placeholderMismatch: badPh.length,
  unescapedApostrophes: unescaped.length, withCyrillic: cyr, tagsBalanced: opens === closes }, null, 1));
if (missing.length) console.log('missing:', missing.slice(0, 15).join(', '));
if (badPh.length) console.log('placeholder mismatch:', badPh.slice(0, 15).join(', '));
if (unescaped.length) console.log('unescaped apostrophe:', unescaped.slice(0, 10).join(', '));
process.exit(missing.length || badPh.length || unescaped.length || opens !== closes ? 1 : 0);
