import { basename } from 'node:path';
import yaml from 'js-yaml';

/** "Seiten/Über uns/Über uns.md" → "/ueber-uns/", so authors need no technical header in their pages. */
export function adresse(datei) {
  const name = basename(datei, '.md').normalize('NFC').toLowerCase()
    .replace(/[äöüß]/g, (c) => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' })[c])
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return name === 'startseite' ? '/' : `/${name}/`;
}

/** Turns the lines "- Name: Adresse" of Menue.yml into navbar items. */
export function menue(text) {
  return yaml.load(text).map((eintrag) => {
    const [label, to] = Object.entries(eintrag)[0];
    // Without the exact match, "/" is highlighted on every page.
    return { label, to, position: 'right', ...(to === '/' && { activeBaseRegex: '^/$' }) };
  });
}
