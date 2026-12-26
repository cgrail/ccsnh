// Runs in the browser, so it must not import inhalt.mjs, which needs Node.

/** All entries of one day, sorted by time. */
export function termineAm(termine, datum) {
  const heute = termine.filter((t) => (t.wochentag === null
    ? t.tag === datum.getDate() && t.monat === datum.getMonth() + 1 && (!t.jahr || t.jahr === datum.getFullYear())
    : t.wochentag === datum.getDay()));
  const entfallen = new Set(heute.filter((t) => t.entfaellt).map((t) => t.name));
  return heute.filter((t) => !entfallen.has(t.name)).sort((a, b) => a.von.localeCompare(b.von));
}

/** The weeks of a month from Monday to Sunday, with the days of the neighboring months. */
export function wochen(jahr, monat) {
  const leer = (new Date(jahr, monat, 1).getDay() + 6) % 7;
  const tage = new Date(jahr, monat + 1, 0).getDate();
  return Array.from({ length: Math.ceil((leer + tage) / 7) }, (_, w) => (
    Array.from({ length: 7 }, (__, t) => new Date(jahr, monat, 1 - leer + w * 7 + t))));
}
