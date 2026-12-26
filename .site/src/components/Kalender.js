import React, { useEffect, useState } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { termineAm, wochen } from '../termine.mjs';

const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

export default function Kalender() {
  const { termine } = useDocusaurusContext().siteConfig.customFields;
  const [heute, setHeute] = useState(null);
  const [monat, setMonat] = useState(null);
  const zuHeute = () => {
    const jetzt = new Date();
    setHeute(jetzt);
    setMonat(new Date(jetzt.getFullYear(), jetzt.getMonth(), 1));
  };
  // Only in the browser: the build does not know the date of the visit.
  useEffect(zuHeute, []);
  if (!monat) return <div className="kalender" />;

  const blaettern = (schritt) => setMonat(new Date(monat.getFullYear(), monat.getMonth() + schritt, 1));
  return (
    <div className="kalender">
      <div className="kalender-kopf">
        <button type="button" className="button button--outline button--primary" onClick={zuHeute}>Heute</button>
        <button type="button" className="button button--link" aria-label="Voriger Monat" onClick={() => blaettern(-1)}>‹</button>
        <button type="button" className="button button--link" aria-label="Nächster Monat" onClick={() => blaettern(1)}>›</button>
        <strong aria-live="polite">{monat.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}</strong>
      </div>
      <table>
        <thead>
          <tr>{TAGE.map((tag) => <th key={tag} scope="col"><abbr title={tag}>{tag.slice(0, 2)}</abbr></th>)}</tr>
        </thead>
        <tbody>
          {wochen(monat.getFullYear(), monat.getMonth()).map((woche) => (
            <tr key={woche[0].getTime()}>
              {woche.map((tag) => <Tag key={tag.getTime()} tag={tag} monat={monat} heute={heute} termine={termine} />)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Tag({ tag, monat, heute, termine }) {
  if (tag.getMonth() !== monat.getMonth()) return <td className="kalender-leer" />;
  const eintraege = termineAm(termine, tag);
  return (
    <td className={eintraege.length ? undefined : 'kalender-leer'}>
      <span className="kalender-tag" aria-current={tag.toDateString() === heute.toDateString() ? 'date' : undefined}>
        <span className="kalender-wochentag">{tag.toLocaleDateString('de-DE', { weekday: 'short' })} </span>
        {tag.getDate()}
      </span>
      {eintraege.map(({ name, von, bis }) => (
        <span className="kalender-termin" key={von + name}>
          {von && <small>{von}{bis && `–${bis}`} Uhr</small>} {name}
        </span>
      ))}
    </td>
  );
}
