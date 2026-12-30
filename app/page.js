import Header from '../components/Header';
import Hero from '../components/Hero';
import QuoteForm from '../components/QuoteForm';
import { Atouts, Demarche } from '../components/Sections';
import Solutions from '../components/Solutions';
import Footer from '../components/Footer';
import APropos from '../components/APropos';
import Galerie from '../components/Galerie';
import Animations from '../components/Animations';
import { contact, avantages, solutions } from './data';

const Cartes = ({ items }) => (
  <div className="grid">
    {items.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}
  </div>
);

export default function Home() {
  return (
    <>
      <Header />
      <Animations />
      <main>
        <Hero />
        <APropos />
        <Atouts />
        <Solutions />
        <Demarche />
        <section id="references">
          <h2>Nos références</h2>
          <Galerie />
        </section>
        <section id="contact" className="alt">
          <h2>Demandez votre devis</h2>
          <QuoteForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
