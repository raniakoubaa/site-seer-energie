'use client';
import { useEffect, useState } from 'react';
import Soleil from './Soleil';
import { slides } from '../app/data';

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [i]);
  const [titre, texte] = slides[i];
  return (
    <section className="hero" id="accueil">
      <div className="texte">
        <div key={i} className="slide">
          <h1>{titre}</h1>
          <p>{texte}</p>
        </div>
        <a href="#contact" className="btn">Demander un devis</a>
        <div className="dots">
          {slides.map((s, n) => <button key={n} aria-label={`Diapositive ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} />)}
        </div>
      </div>
      <Soleil />
    </section>
  );
}
