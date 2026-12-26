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

const WOCHENTAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const UHR = '(?:[01]?\\d|2[0-3]):[0-5]\\d';
const TERMIN = new RegExp(`^(entfällt )?(?:jeden (${WOCHENTAGE.join('|')})|(\\d{1,2})\\.(\\d{1,2})\\.(\\d{4})?)(?: (${UHR})(?:-(${UHR}))?)?$`);

/** Turns the lines "- Name: Tag Uhrzeit" of Termine.yml into calendar entries. A wrong line stops the build. */
export function termine(text) {
  const liste = (yaml.load(text) ?? []).map((eintrag) => {
    const [name, wann] = Object.entries(eintrag)[0];
    const treffer = TERMIN.exec(String(wann).normalize('NFC').trim());
    const fehler = new Error(`Termine.yml: „${name}: ${wann}“ ist kein gültiger Termin.`);
    if (!treffer) throw fehler;
    const [, entfaellt, wochentag, tag, monat, jahr, von, bis] = treffer;
    // 2028 is a leap year, so 29.02. is valid without a year.
    if (tag && new Date(Number(jahr ?? 2028), monat - 1, tag).getDate() !== Number(tag)) throw fehler;
    if (monat > 12 || monat < 1) throw fehler;
    return {
      name,
      entfaellt: Boolean(entfaellt),
      wochentag: wochentag ? WOCHENTAGE.indexOf(wochentag) : null,
      tag: Number(tag ?? 0),
      monat: Number(monat ?? 0),
      jahr: Number(jahr ?? 0),
      von: von?.padStart(5, '0') ?? '',
      bis: bis?.padStart(5, '0') ?? '',
    };
  });
  const unbekannt = liste.find((t) => t.entfaellt && !liste.some((u) => !u.entfaellt && u.name === t.name));
  if (unbekannt) throw new Error(`Termine.yml: „${unbekannt.name}“ entfällt, steht aber nicht im Kalender.`);
  return liste;
}

const ZEICHEN = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#039;': "'" };
const klartext = (xml) => xml.replace(/&(?:amp|lt|gt|quot|#039);/g, (c) => ZEICHEN[c]).trim();

/** The newest sermons of the podcast feed. A feed without usable entries stops the build, so the old website stays. */
export function predigten(feed, anzahl = 10) {
  // shortcut: reads only the format of podcast_feed.php, use an XML parser for any other feed.
  const liste = [...feed.matchAll(/<item>(.*?)<\/item>/gs)].map(([, eintrag]) => {
    const feld = (name) => klartext(new RegExp(`<${name}>(.*?)</${name}>`, 's').exec(eintrag)?.[1] ?? '');
    const audio = klartext(/<enclosure url="([^"]*)"/.exec(eintrag)?.[1] ?? '');
    const datum = new Date(feld('pubDate'));
    const titel = feld('itunes:subtitle') || feld('title');
    if (!audio.startsWith('https://') || !titel || Number.isNaN(datum.getTime())) {
      throw new Error(`Predigten: Der Eintrag „${titel}“ im Podcast-Feed ist unvollständig.`);
    }
    // The description is: details, empty line, summary, empty line, keywords.
    const [, ...absaetze] = feld('description').replace(/\n\s*Stichwörter: [^\n]*$/, '').split(/\n\s*\n/);
    return {
      titel,
      prediger: feld('itunes:author'),
      datum,
      audio,
      // The archive opens a sermon by its file name.
      seite: audio.replace('/archiv/', '/?predigt='),
      stichwoerter: feld('itunes:keywords').split(',').map((wort) => wort.trim()).filter(Boolean),
      text: absaetze.join('\n').split('\n').map((zeile) => zeile.replace(/^\s*[•*-]\s+/, '').trim()).filter(Boolean),
    };
  });
  if (!liste.length) throw new Error('Predigten: Der Podcast-Feed enthält keine Predigten.');
  return liste.sort((a, b) => b.datum - a.datum).slice(0, anzahl).map((p) => ({
    ...p,
    datum: p.datum.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  }));
}
