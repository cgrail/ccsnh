import assert from 'node:assert/strict';
import { test } from 'node:test';
import { externeLinks, pruefe } from './links.mjs';

test('external links, images and recordings are found once, other addresses are not', () => {
  const html = `<link rel="canonical" href="https://a.de/kopf"><a class="x" href="https://a.de/?b=1&amp;c=2">A</a>
    <a href="https://a.de/?b=1&amp;c=2">A</a><audio controls="" src="https://a.de/it&#x27;s.mp3"></audio>
    <a href="/intern/">B</a><a href="mailto:a@a.de">C</a><a href="https://predigten.ccsnh.de/?tags=Segen">D</a>`;
  assert.deepEqual(externeLinks(html), ['https://a.de/?b=1&c=2', "https://a.de/it's.mp3"]);
});

const ergebnis = async (hole) => (await pruefe('https://a.de/', hole)).ergebnis;
const status = (code) => async () => new Response('', { status: code });
const fehler = (code) => async () => { throw new TypeError('fetch failed', { cause: { code } }); };

test('only a page or a website that does not exist is broken', async () => {
  assert.equal(await ergebnis(status(200)), 'gut');
  assert.equal(await ergebnis(status(404)), 'kaputt');
  assert.equal(await ergebnis(status(410)), 'kaputt');
  assert.equal(await ergebnis(fehler('ENOTFOUND')), 'kaputt');
});

test('a blocked or slow website is not reported as broken', async () => {
  assert.equal(await ergebnis(status(403)), 'unklar');
  assert.equal(await ergebnis(status(503)), 'unklar');
  assert.equal(await ergebnis(fehler('ECONNREFUSED')), 'unklar');
  assert.equal(await ergebnis(async () => { throw new Error('timeout'); }), 'unklar');
});
