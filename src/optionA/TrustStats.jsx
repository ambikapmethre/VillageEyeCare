import { useCountUp } from '../hooks/useCountUp.js';

function Stat({ value, suffix, label, delay }) {
  const [ref, n] = useCountUp(value, 1400 + value * 6);
  return (
    <li className="stat reveal" style={{ '--d': `${delay}s` }}>
      <span className="stat__num" ref={ref} aria-hidden="true">
        {n}
        {suffix && <span className="stat__suffix">{suffix}</span>}
      </span>
      <span className="sr-only">{`${value}${suffix}`}</span>
      <span className="stat__label">{label}</span>
    </li>
  );
}

export default function TrustStats({ items }) {
  return (
    <div className="stats on-dark">
      <ul className="stats__list" aria-label="Village Eyecare at a glance">
        {items.map((s, i) => (
          <Stat key={s.label} {...s} delay={0.1 + i * 0.1} />
        ))}
      </ul>
    </div>
  );
}
