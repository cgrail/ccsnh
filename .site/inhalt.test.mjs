import assert from 'node:assert/strict';
import { test } from 'node:test';
import { adresse, menue } from './inhalt.mjs';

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
