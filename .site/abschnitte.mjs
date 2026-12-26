import { adresse } from './inhalt.mjs';

const BLOECKE = ['kalender', 'karte', 'predigten'];
const element = (tagName, className, children) => ({ type: 'element', tagName, properties: { className: [className] }, children });
const sichtbar = (knoten) => knoten.children.filter((k) => k.type !== 'text' || k.value.trim());

/** Puts each heading and the content below it into one element. Content before the first heading stays as it is. */
function gruppiere(knoten, ueberschrift, tagName, className) {
  const vorher = [];
  const gruppen = [];
  for (const k of knoten) {
    if (k.tagName === ueberschrift) gruppen.push(element(tagName, className, [k]));
    else (gruppen.at(-1)?.children ?? vorher).push(k);
  }
  return [vorher, gruppen];
}

/** Rehype plugin: gives the plain Markdown pages the structure that custom.css needs. */
export default function abschnitte() {
  return (baum, datei) => {
    for (const p of baum.children.filter((k) => k.tagName === 'p')) {
      const inhalt = sichtbar(p);
      // Markdown puts the tags into a paragraph, where a table or a div is invalid.
      if (inhalt.some((k) => BLOECKE.includes(k.tagName))) p.tagName = 'div';
      if (inhalt.length === 1 && inhalt[0].tagName === 'a') p.properties = { ...p.properties, className: ['knopf'] };
    }
    if (adresse(datei.path) !== '/') return;

    const code = baum.children.filter((k) => k.type === 'mdxjsEsm');
    const [titel, teile] = gruppiere(baum.children.filter((k) => k.type !== 'mdxjsEsm'), 'h2', 'section', 'abschnitt');
    for (const teil of teile) {
      const [vorher, gruppen] = gruppiere(teil.children, 'h3', 'div', 'gruppe');
      teil.children = [...vorher, ...gruppen];
    }
    baum.children = [...code, element('div', 'titel', titel), ...teile];
  };
}
