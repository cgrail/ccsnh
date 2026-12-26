import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { adresse, menue, termine } from './inhalt.mjs';
import { termineAm, wochen } from './src/termine.mjs';

test('the file name becomes the address', () => {
  assert.equal(adresse('/x/Seiten/Wer-wir-sind/Wer-wir-sind.md'), '/wer-wir-sind/');
});

test('umlauts and spaces are allowed in file names, also decomposed as macOS writes them', () => {
  assert.equal(adresse('/x/Über uns & Größe!.md'.normalize('NFD')), '/ueber-uns-groesse/');
});

test('Startseite is the root of the website', () => {
  assert.equal(adresse('/x/Startseite/Startseite.md'), '/');
});

test('menu lines become navbar items in the same order', () => {
  const items = menue('- Start: /\n- Extern: https://example.org/a\n');
  assert.deepEqual(items.map(({ label, to }) => [label, to]), [['Start', '/'], ['Extern', 'https://example.org/a']]);
});

const amTag = (text, jahr, monat, tag) => termineAm(termine(text), new Date(jahr, monat - 1, tag)).map((t) => `${t.von} ${t.name}`.trim());

test('weekly, yearly and single entries appear on their days, sorted by time', () => {
  const text = '- Fest: 04.07.2027 14:00-18:00\n- Gottesdienst: jeden Sonntag 9:30\n- Dank: 4.7.\n';
  assert.deepEqual(amTag(text, 2027, 7, 4), ['Dank', '09:30 Gottesdienst', '14:00 Fest']);
  assert.deepEqual(amTag(text, 2028, 7, 4), ['Dank']);
  assert.deepEqual(amTag(text, 2027, 7, 5), []);
});

test('a cancelled entry is missing only on its day', () => {
  const text = '- Jugendkreis: jeden Freitag 18:00\n- Jugendkreis: entfällt 01.01.2027\n';
  assert.deepEqual(amTag(text, 2027, 1, 1), []);
  assert.deepEqual(amTag(text, 2027, 1, 8), ['18:00 Jugendkreis']);
});

test('a wrong line stops the build and names the line', () => {
  for (const wann of ['jeden Sontag 10:30', '31.02.2027', '01.13.2027', '01.00.2027', '04.07.2027 25:00', 'entfällt 04.07.2027']) {
    assert.throws(() => termine(`- Fest: ${wann}\n`), /Termine\.yml: „Fest/, wann);
  }
});

test('a file without entries gives an empty calendar', () => {
  assert.deepEqual(termine('# leer\n'), []);
});

test('a month starts on Monday and contains all its days', () => {
  const dezember = wochen(2026, 11);
  assert.equal(dezember.length, 5);
  assert.equal(dezember[0][0].toDateString(), new Date(2026, 10, 30).toDateString());
  assert.equal(dezember[4][6].toDateString(), new Date(2027, 0, 3).toDateString());
  assert.equal(wochen(2027, 1).length, 4);
});

test('the real Termine.yml is valid', () => {
  assert.ok(termine(readFileSync(new URL('../Seiten/Termine.yml', import.meta.url), 'utf8')).length);
});
