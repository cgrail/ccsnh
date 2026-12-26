import assert from 'node:assert/strict';
import { test } from 'node:test';
import abschnitte from './abschnitte.mjs';

const el = (tagName, ...children) => ({ type: 'element', tagName, properties: {}, children });
const text = (value) => ({ type: 'text', value });
const lauf = (path, ...children) => {
  const baum = { type: 'root', children };
  abschnitte()(baum, { path });
  return baum.children;
};
const namen = (knoten) => knoten.map((k) => k.properties?.className?.[0] ?? k.tagName ?? k.type);

test('the start page gets a title, sections and groups', () => {
  const seite = lauf('/x/Startseite.md', { type: 'mdxjsEsm' }, el('h1'), el('p'), el('h2'), el('p'), el('h2'), el('h3'), el('p'), el('h3'));
  assert.deepEqual(namen(seite), ['mdxjsEsm', 'titel', 'abschnitt', 'abschnitt']);
  assert.deepEqual(namen(seite[1].children), ['h1', 'p']);
  assert.deepEqual(namen(seite[3].children), ['h2', 'gruppe', 'gruppe']);
});

test('other pages keep their flat structure', () => {
  assert.deepEqual(namen(lauf('/x/Musical.md', el('h2'), el('p'))), ['h2', 'p']);
});

test('a link alone in its paragraph is a button, a link in a sentence is not', () => {
  const [allein, imSatz] = lauf('/x/Musical.md', el('p', el('a'), text('\n')), el('p', text('Siehe '), el('a')));
  assert.deepEqual(allein.properties.className, ['knopf']);
  assert.equal(imSatz.properties.className, undefined);
});

test('the paragraph around the calendar becomes a div', () => {
  assert.equal(lauf('/x/Musical.md', el('p', el('kalender')))[0].tagName, 'div');
});
