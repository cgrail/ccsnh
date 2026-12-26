/** All external addresses in the links, images and recordings of a page. Docusaurus checks the internal ones. */
export function externeLinks(html) {
  const treffer = html.matchAll(/<(?:a|audio|img|iframe)\s(?:[^>]*\s)?(?:href|src)="(https?:[^"]*)"/g);
  const adressen = [...treffer].map(([, url]) => url.replaceAll('&#x27;', "'").replaceAll('&amp;', '&'));
  // The sermon archive answers every search with 200, so a check of these links finds nothing.
  return [...new Set(adressen)].filter((url) => !url.startsWith('https://predigten.ccsnh.de/?'));
}

/** Only a clear "does not exist" is "kaputt". Some websites block GitHub or are down for a moment: "unklar". */
export async function pruefe(url, hole = fetch) {
  try {
    const antwort = await hole(url, { signal: AbortSignal.timeout(20_000) });
    await antwort.body?.cancel();
    if (antwort.ok) return { url, ergebnis: 'gut' };
    return { url, ergebnis: [404, 410].includes(antwort.status) ? 'kaputt' : 'unklar', grund: antwort.status };
  } catch (fehler) {
    const grund = fehler.cause?.code ?? fehler.message;
    return { url, ergebnis: grund === 'ENOTFOUND' ? 'kaputt' : 'unklar', grund };
  }
}
