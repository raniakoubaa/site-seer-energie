'use client';
import { useEffect, useState } from 'react';
import { contact } from '../app/data';
import './Header.css';

const liens = [['accueil', 'Accueil'], ['apropos', 'À propos'], ['solutions', 'Solutions'], ['references', 'Références'], ['contact', 'Contact']];

// Remplacez les « # » par les adresses de vos pages.
const reseaux = [
  ['Facebook', 'https://www.facebook.com/SEER.Energie?locale=fr_FR', 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z'],
  // ['Instagram', '#', 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01'],
  // ['LinkedIn', '#', 'M5 10v10M5 5h.01M11 20V10M11 14a4 4 0 0 1 8 0v6'],
];

const Icone = ({ d }) => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export default function Header() {
  const [ouvert, setOuvert] = useState(false);
  const fermer = () => setOuvert(false);

  useEffect(() => {
    const touche = (e) => e.key === 'Escape' && setOuvert(false);
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, []);

  const logo = <a href="#accueil" className="logo" onClick={fermer}><img src="/seer-logo-rond.png" alt="Seer Energie" width="64" height="64" /></a>;

  return (
    <>
      <div className="topbar">
        <div className="infos">
          <a href={`tel:${contact.tel}`}><Icone d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" /> Tél : +216-96-944-999</a>
          <a href="mailto:seer.energie@gmail.com"><Icone d="M21 3L3 10l7 3 3 7 8-17zM10 13l11-10" /> Email : seer.energie@gmail.com</a>
        </div>
        <div className="sociaux">
          {reseaux.map(([nom, url, d]) => <a key={nom} href={url} aria-label={nom}><Icone d={d} /></a>)}
        </div>
      </div>
      <header>
        {logo}
        <button className="burger" aria-label="Ouvrir le menu" aria-expanded={ouvert} onClick={() => setOuvert(true)}>
          <span /><span /><span />
        </button>
        {ouvert && <div className="voile-menu" onClick={fermer} />}
        <nav className={ouvert ? 'tiroir ouvert' : 'tiroir'}>
          <div className="tiroir-tete">
            {logo}
            <button onClick={fermer} aria-label="Fermer le menu">✕</button>
          </div>
          {liens.map(([id, nom]) => <a key={id} href={`#${id}`} onClick={fermer}>{nom}</a>)}
          <a href="#contact" className="btn" onClick={fermer}>Demander un devis</a>
        </nav>
      </header>
    </>
  );
}
