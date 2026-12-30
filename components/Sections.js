import s from './Sections.module.css';
import { atouts, etapes } from '../app/data';

const Icone = ({ d }) => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const iconesAtouts = [
  'M5 6h14l2 12H3L5 6zM4 12h16M12 6v12', // panneau
  'M4 20V10M10 20V4M16 20v-7M22 20H2', // étude
  'M15 7a4 4 0 1 1-4 4M11 11l-8 8v2h4v-2h2v-2h2l2-2', // clé
  'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 8v4M10 10h4', // lieu
];

const iconesEtapes = [
  'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5', // loupe
  'M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 7l3 3', // crayon
  'M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9M14 6l3-3', // outil
  'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5', // contrôle
  'M2 9l10-5 10 5-10 5L2 9zM6 11v5c3 3 9 3 12 0v-5', // formation
  'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3z', // assistance
];

export function Atouts() {
  return (
    <section className={s.bleu}>
      <h2>Pourquoi choisir Seer Energie ?</h2>
      <div className={s.grille}>
        {atouts.map(([t, d], i) => (
          <article key={t}>
            <span className={s.icone}><Icone d={iconesAtouts[i]} /></span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Demarche() {
  return (
    <section className={s.vert}>
      <h2>Notre démarche</h2>
      <div className={s.grille}>
        {etapes.map(([t, d], i) => (
          <article key={t}>
            <b className={s.numero}>0{i + 1}</b>
            <span className={s.icone}><Icone d={iconesEtapes[i]} /></span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
