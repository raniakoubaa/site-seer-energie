import s from './Soleil.module.css';

export default function Soleil() {
  return (
    <svg className={s.scene} viewBox="0 0 500 420" role="img" aria-label="Soleil et panneau photovoltaïque">
      <circle className={s.halo} cx="370" cy="100" r="85" fill="#f6b81a" opacity=".25" />
      <g className={s.rayons} stroke="#ffd45a" strokeWidth="8" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1="370" y1="22" x2="370" y2="2" transform={`rotate(${i * 30} 370 100) translate(0 4)`} />)}
      </g>
      <circle cx="370" cy="100" r="56" fill="#ffc52e" />
      <ellipse cx="245" cy="385" rx="200" ry="18" fill="#000" opacity=".25" />
      <path d="M170 300L150 380M330 300L355 380M165 340H340" stroke="#b9c9da" strokeWidth="10" strokeLinecap="round" />
      <path d="M110 170H380L450 310H40Z" fill="#1d5fb0" stroke="#e6eef7" strokeWidth="8" strokeLinejoin="round" />
      <path d="M87 217H403M63 263H427M178 170L143 310M245 170V310M312 170L347 310" stroke="#cfe0f2" strokeWidth="3" />
      <path className={s.eclat} d="M150 174L96 306H140L194 174Z" fill="#fff" opacity=".18" />
    </svg>
  );
}
