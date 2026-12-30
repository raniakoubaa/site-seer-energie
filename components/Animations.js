'use client';
import { useEffect } from 'react';

export default function Animations() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('main section h2, main article, form').forEach((el, i) => {
      el.classList.add('reveal');
      el.style.animationDelay = `${(i % 4) * 0.12}s`;
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return null;
}
