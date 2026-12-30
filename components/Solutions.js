'use client';
import { useRef, useState } from 'react';
import s from './Solutions.module.css';
import { solutions } from '../app/data';

const icones = [
  'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6', // maison
  'M3 21V9l6 4V9l6 4V4h6v17H3zM7 17h2M13 17h2', // industrie
  'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11zM9 14a3 3 0 0 0 3 3', // eau
  'M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11z', // lampe
];

export default function Solutions() {
  const video = useRef(null);
  const [lecture, setLecture] = useState(false);
  const jouer = () => {
    setLecture(true);
    video.current.play();
  };
  return (
    <section id="solutions" className={s.section}>
      <div>
        <h2>Nos solutions</h2>
        {solutions.map(([, titre, texte], i) => (
          <article key={titre} className={s.ligne}>
            <span className={s.rond}>
              <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icones[i]} />
              </svg>
            </span>
            <div>
              <h3>{titre}</h3>
              <p>{texte}</p>
            </div>
          </article>
        ))}
      </div>
      <div className={s.cadre}>
        <video ref={video} src="/videos/video-seer.mp4" poster="/videos/video-1.jpg" controls={lecture} playsInline preload="none" />
        {!lecture && (
          <div className={s.voile}>
            <button onClick={jouer} aria-label="Lire la vidéo">▶</button>
            <strong>Nos réalisations<br />sur le terrain</strong>
          </div>
        )}
      </div>
    </section>
  );
}
