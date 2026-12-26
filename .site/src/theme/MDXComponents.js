import React, { useState } from 'react';
import MDXComponents from '@theme-original/MDXComponents';

// Loads third-party content only after a click, so no data goes out without consent.
function Einbettung({ name, anbieter, src }) {
  const [offen, setOffen] = useState(false);
  if (offen) return <iframe className="einbettung" title={name} src={src} />;
  return (
    // A span, because Markdown puts the tag into a paragraph and a div is invalid there.
    <span className="einbettung">
      <button type="button" className="button button--primary" onClick={() => setOffen(true)}>{name} anzeigen</button>
      <small>Dabei werden Daten an {anbieter} übertragen.</small>
    </span>
  );
}

// Lower-case names, because Markdown turns HTML tags into lower case.
export default {
  ...MDXComponents,
  kalender: () => (
    <Einbettung
      name="Kalender"
      anbieter="Google"
      src="https://calendar.google.com/calendar/embed?src=dbbo1fmdclimft9fa997jga468%40group.calendar.google.com&ctz=Europe%2FBerlin"
    />
  ),
  karte: () => (
    <Einbettung
      name="Karte"
      anbieter="OpenStreetMap France"
      src="https://umap.openstreetmap.fr/de/map/vaterhaus-calvary-chapel-sinsheim-ev-am-leitzelbac_781271?scaleControl=false&miniMap=false&scrollWheelZoom=false&zoomControl=true&allowEdit=false&moreControl=true&datalayersControl=true&captionBar=false"
    />
  ),
};
