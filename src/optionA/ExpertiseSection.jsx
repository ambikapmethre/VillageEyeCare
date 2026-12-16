import { useEffect, useRef, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { differentiators, links } from './content.js';
import ServiceCard from './ServiceCard.jsx';
import ServiceCardB from './ServiceCardB.jsx';

/* Review switch between the two card layouts (?services=a|b) */
const VARIANTS = ['a', 'b'];

export default function ExpertiseSection() {
  const featured = differentiators.filter((d) => d.featured);
  const initial = new URLSearchParams(window.location.search).get('services');
  const [variant, setVariant] = useState(VARIANTS.includes(initial) ? initial : 'b');
  const choose = (v) => {
    setVariant(v);
    const url = new URL(window.location.href);
    url.searchParams.set('services', v);
    window.history.replaceState(null, '', url);
  };
  /* useReveal only scans on first load: reveal rows of a newly chosen layout */
  const ref = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    ref.current?.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }, [variant]);
  const Card = variant === 'b' ? ServiceCardB : ServiceCard;
  return (
    <section ref={ref} className={`section services services--${variant}`} aria-labelledby="services-title">
      <div className="container">
        <div className="variant-switch" role="group" aria-label="Services layout option">
          {VARIANTS.map((v) => (
            <button key={v} type="button" aria-pressed={variant === v} onClick={() => choose(v)}>
              Cards {v.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="section-head section-head--center">
          <span className="eyebrow reveal">Services &amp; Eyewear</span>
          <h2 id="services-title" className="reveal" style={{ '--d': '.08s' }}>
            Specialty care, advanced testing &amp; designer eyewear
          </h2>
        </div>
        <ul className={variant === 'b' ? 'sb-grid' : 'services__grid'}>
          {featured.map((d, i) => (
            <li key={`${variant}-${d.id}`} className="reveal" style={{ '--d': `${(i % 3) * 0.12}s` }}>
              <Card item={d} index={i} />
            </li>
          ))}
        </ul>
        {variant === 'b' && (
          <div className="sb-cta reveal">
            <a className="btn btn--primary" href={links.appointment} target="_blank" rel="noopener">
              <CalendarCheck size={18} aria-hidden="true" /> Make An Appointment
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
