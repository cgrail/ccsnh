import { readdirSync, readFileSync } from 'node:fs';
import { externeLinks, pruefe } from './links.mjs';

const seiten = new Map();
for (const datei of readdirSync('build', { recursive: true }).filter((name) => name.endsWith('.html'))) {
  for (const url of externeLinks(readFileSync(`build/${datei}`, 'utf8'))) seiten.set(url, [...(seiten.get(url) ?? []), datei]);
}
if (!seiten.size) throw new Error('Keine Links gefunden. Zuerst „npm run build“ ausführen.');

const ergebnisse = await Promise.all([...seiten.keys()].map((url) => pruefe(url)));
for (const { url, ergebnis, grund } of ergebnisse.filter((e) => e.ergebnis !== 'gut')) {
  // GitHub shows these lines on the page of the run and in the pull request.
  console.log(`::${ergebnis === 'kaputt' ? 'error' : 'warning'}::Link ${ergebnis} (${grund}): ${url} in ${seiten.get(url).join(', ')}`);
}
console.log(`${ergebnisse.length} externe Links geprüft.`);
if (ergebnisse.some((e) => e.ergebnis === 'kaputt')) process.exitCode = 1;
