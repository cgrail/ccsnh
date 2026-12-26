import React, { useRef, useState } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const ARCHIV = 'https://predigten.ccsnh.de/';
const pausiereAndere = (audio) => document.querySelectorAll('.predigt audio').forEach((a) => a !== audio && a.pause());

export default function Predigten() {
  const { predigten } = useDocusaurusContext().siteConfig.customFields;
  return (
    <div className="predigten">
      {predigten.map((predigt, i) => <Predigt key={predigt.audio} {...predigt} neueste={i === 0} />)}
    </div>
  );
}

function Predigt({ titel, prediger, datum, audio, seite, stichwoerter, text: [anfang, ...rest], neueste }) {
  const player = useRef(null);
  const [offen, setOffen] = useState(false);
  const [laeuft, setLaeuft] = useState(false);
  const umschalten = () => {
    setOffen(true);
    // If the recording does not load, the player itself shows the error.
    if (player.current.paused) player.current.play().catch(() => {});
    else player.current.pause();
  };
  return (
    <article className="predigt">
      <button type="button" className="predigt-knopf" aria-label={`${titel} ${laeuft ? 'pausieren' : 'anhören'}`} onClick={umschalten}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={laeuft ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M8 5v14l11-7z'} /></svg>
      </button>
      <div>
        <p className="predigt-daten">{neueste && <strong>Neueste Predigt</strong>}{datum} · {prediger}</p>
        <h2><a href={seite}>{titel}</a></h2>
        {/* Without preload, the browser contacts the sermon server only after a click. */}
        <audio
          ref={player}
          controls
          preload="none"
          hidden={!offen}
          src={audio}
          aria-label={`Predigt: ${titel}`}
          onPlay={(e) => { pausiereAndere(e.currentTarget); setLaeuft(true); }}
          onPause={() => setLaeuft(false)}
        />
        {anfang && <p>{anfang}</p>}
        {rest.length > 0 && (
          <details open={neueste}>
            <summary>Ganze Zusammenfassung</summary>
            {rest.map((absatz) => <p key={absatz}>{absatz}</p>)}
          </details>
        )}
        <p className="predigt-links">
          {/* The archive blocks crawlers on its filter pages. */}
          {stichwoerter.map((wort) => <a key={wort} className="predigt-stichwort" rel="nofollow" href={`${ARCHIV}?tags=${encodeURIComponent(wort)}`}>#{wort}</a>)}
          <a className="predigt-mehr" href={seite} aria-label={`Zur Predigt: ${titel}`}>Zur Predigt →</a>
        </p>
      </div>
    </article>
  );
}
