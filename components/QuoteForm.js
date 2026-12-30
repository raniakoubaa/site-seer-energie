'use client';
import { useState } from 'react';
import { solutions } from '../app/data';
import './QuoteForm.css';

// Collez ici la clé reçue par e-mail depuis https://web3forms.com
const CLE = '51f8f613-de39-47a0-a590-2b683ad326c7';
const DESTINATAIRE = 'seer.energie@gmail.com';

// Question adaptée à chaque type de projet, dans l'ordre de app/data.js
const questions = ['Facture d’électricité moyenne (DT)', 'Facture d’électricité moyenne (DT)', 'Profondeur du puits (m)', 'Nombre de lampes'];

const vide = { nom: '', tel: '', ville: '', type: solutions[0][1], detail: '', message: '' };

export default function QuoteForm() {
  const [f, setF] = useState(vide);
  const [etat, setEtat] = useState('');
  const champ = (k) => ({ value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }) });
  const question = questions[solutions.findIndex(([, t]) => t === f.type)] || 'Précision';

  const texte = [
    'Demande de devis - Seer Energie',
    f.nom && `Nom : ${f.nom}`,
    f.tel && `Téléphone : ${f.tel}`,
    f.ville && `Ville : ${f.ville}`,
    `Projet : ${f.type}`,
    f.detail && `${question} : ${f.detail}`,
    f.message && `Message : ${f.message}`,
  ].filter(Boolean).join('\n');

  const envoyer = async (e) => {
    e.preventDefault();
    const piege = e.target.elements.site.value;
    setEtat('envoi');
    try {
      if (piege) return;
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: CLE, subject: `Devis ${f.type} - ${f.nom}`, from_name: 'Site Seer Energie', message: texte }),
      });
      const reponse = await res.json();
      if (!reponse.success) throw new Error(reponse.message);
      setEtat('ok');
      setF(vide);
    } catch {
      setEtat('erreur');
    }
  };

  return (
    <form onSubmit={envoyer}>
      <input required placeholder="Votre nom" aria-label="Votre nom" autoComplete="name" {...champ('nom')} />
      <input required type="tel" pattern="[0-9+ ]{8,}" title="Au moins 8 chiffres" placeholder="Numéro de téléphone" aria-label="Numéro de téléphone" autoComplete="tel" {...champ('tel')} />
      <input placeholder="Ville" aria-label="Ville" {...champ('ville')} />
      <select aria-label="Type de projet" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value, detail: '' })}>
        {solutions.map(([, t]) => <option key={t}>{t}</option>)}
      </select>
      <input type="number" min="0" placeholder={question} aria-label={question} {...champ('detail')} />
      <textarea rows={3} placeholder="Votre besoin" aria-label="Votre besoin" {...champ('message')} />
      <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <button className="btn" disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Envoi en cours…' : 'Envoyer ma demande'}</button>
      <div role="status">
        {etat === 'ok' && <p>✅ Merci, votre demande a été transmise.</p>}
        {etat === 'erreur' && <p>L’envoi a échoué. <a href={`mailto:${DESTINATAIRE}?subject=${encodeURIComponent('Demande de devis')}&body=${encodeURIComponent(texte)}`}><u>Envoyer depuis votre messagerie</u></a></p>}
      </div>
    </form>
  );
}
