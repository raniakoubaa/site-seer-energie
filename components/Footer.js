'use client';
import { useState } from 'react';
import s from './Footer.module.css';
import { contact } from '../app/data';

// Remplacez les « # » par les adresses de vos pages.
const reseaux = [['Facebook', 'f', 'https://www.facebook.com/Aymen.SEERenergie?locale=fr_FR']];

export default function Footer() {
  const [email, setEmail] = useState('');
  const wa = `https://wa.me/${contact.tel.slice(1)}`;
  const abonner = (e) => {
    e.preventDefault();
    window.open(`${wa}?text=${encodeURIComponent('Je souhaite recevoir vos nouveautés à cette adresse : ' + email)}`, '_blank', 'noopener');
  };
  const pastilles = [
    ['📱', 'Num de téléphone', contact.telAffiche, `tel:${contact.tel}`],
    ['📍', 'Adresse', contact.adresse, `https://maps.google.com/?q=${encodeURIComponent(contact.adresse)}`],
    ['💬', 'WhatsApp', contact.wa, `tel:${contact.wa}`],
  ];
  return (
    <footer className={s.pied}>
      <div className={s.colonnes}>
        <div>
          <img src="/logo.png" alt="Seer Energie" width="130" height="130" />
          <div className={s.reseaux}>
            {reseaux.map(([nom, signe, url]) => <a key={nom} href={url} aria-label={nom}>{signe}</a>)}
          </div>
        </div>
        <div>
          <h3>À propos de Seer Energie</h3>
          <p>Fondée en 2018 à Sfax, Seer Energie réalise des installations photovoltaïques pour les maisons et les professionnels, le pompage solaire, et propose des lampes solaires.</p>
        </div>
        <div>
          <h3>Abonnez-vous à nos nouvelles</h3>
          <p>Laissez votre e-mail et envoyez-le-nous par WhatsApp.</p>
          <form onSubmit={abonner} className={s.abonnement}>
            <input type="email" required placeholder="Votre adresse e-mail" aria-label="Votre adresse e-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button aria-label="S’abonner">➤</button>
          </form>
        </div>
      </div>
      <div className={s.pastilles}>
        {pastilles.map(([icone, titre, texte, url]) => (
          <a key={titre} href={url}>
            <span>{icone}</span>
            <div><strong>{titre} :</strong><br />{texte}</div>
          </a>
        ))}
      </div>
      <p className={s.droits}>Copyright © 2026 SEER ENERGIE</p>
      <a href="#accueil" className={s.haut} aria-label="Retour en haut">↑</a>
    </footer>
  );
}
