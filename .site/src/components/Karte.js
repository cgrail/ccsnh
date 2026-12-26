import React, { useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

const UMAP = 'https://umap.openstreetmap.fr/de/map/vaterhaus-calvary-chapel-sinsheim-ev-am-leitzelbac_781271?scaleControl=false&miniMap=false&scrollWheelZoom=false&zoomControl=true&allowEdit=false&moreControl=true&datalayersControl=true&captionBar=false';

// Shows our own picture of the map. The live map loads only after a click, so no data goes out without consent.
export default function Karte() {
  const [offen, setOffen] = useState(false);
  const bild = useBaseUrl('/karte.webp');
  if (offen) return <div className="karte"><iframe title="Karte" src={UMAP} /></div>;
  return (
    <div className="karte">
      <img src={bild} width="1600" height="480" loading="lazy" alt="Karte: Am Leitzelbach 20, westlich der Autobahn-Ausfahrt Sinsheim" />
      <div className="karte-text">
        <button type="button" className="button button--primary" onClick={() => setOffen(true)}>Bewegliche Karte laden</button>
        <small>Dabei werden Daten an OpenStreetMap France übertragen.</small>
        <small>Kartendaten © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a></small>
      </div>
    </div>
  );
}
