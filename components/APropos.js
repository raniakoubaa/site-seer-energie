import s from './APropos.module.css';
import { avantages } from '../app/data';

export default function APropos() {
  return (
    <section id="apropos" className={s.section}>
      <div className={s.grille}>
        <div className={s.visuel}>
          <img src="/photos/etude.jpg" alt="L’équipe sur un chantier solaire" />
          <div className={s.badge}><strong>2018</strong><span>année de fondation</span></div>
        </div>
        <div>
          <span className={s.label}> Qui sommes-nous</span>
          <h2>Seer Energie, votre spécialiste <em>photovoltaïque</em></h2>
          <p>Fondée en 2018, Seer Energie propose des solutions solaires aux particuliers et aux professionnels, de l’étude de votre besoin à la mise en service.</p>
          <div className={s.liste}>
            {avantages.map((a, i) => (
              <article key={a} className={s.avantage}>
                
                <p>{a}</p>
              </article>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
