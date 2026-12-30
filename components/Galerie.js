'use client';
import { useRef, useState } from 'react';
import './Galerie.css';

// Pour ajouter une photo : copiez-la dans public/photos puis ajoutez une ligne ici.
const photos = [
  
  ['chantier-2.jpg', 'Installation sur terrasse'],
  ['chantier-3.jpg', 'Installation sur toit'],
  ['chantier-4.jpg', 'pompage'],
  ['chantier-5.jpg', 'Notre équipe sur le terrain'],
];

export default function Galerie() {
  const boite = useRef(null);
  const [i, setI] = useState(0);
  const ouvrir = (n) => { setI(n); boite.current.showModal(); };
  const aller = (pas) => setI((i + pas + photos.length) % photos.length);
  const [fichier, titre] = photos[i];
  return (
    <>
      <div className="galerie">
        {photos.map(([f, t], n) => (
          <article key={f}>
            <button className="vignette" onClick={() => ouvrir(n)} aria-label={`Agrandir : ${t}`}>
              <img src={`/photos/${f}`} alt={t} loading="lazy" />
            </button>
            <h3>{t}</h3>
          </article>
        ))}
      </div>
      <dialog ref={boite} className="plein" aria-label={titre}
        onClick={(e) => e.target === boite.current && boite.current.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') aller(-1); if (e.key === 'ArrowRight') aller(1); }}>
        <img src={`/photos/${fichier}`} alt={titre} />
        <button className="fermer" onClick={() => boite.current.close()} aria-label="Fermer">✕</button>
        <button className="avant" onClick={() => aller(-1)} aria-label="Photo précédente">‹</button>
        <button className="apres" onClick={() => aller(1)} aria-label="Photo suivante">›</button>
      </dialog>
    </>
  );
}
