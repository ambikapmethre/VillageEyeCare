import { Aperture, ArrowUpRight, CalendarCheck, CircleDot, Droplets, Eye, Glasses, ScanEye } from 'lucide-react';
import { differentiators, links } from '../data/content.js';

const ICONS = { keratoconus: Eye, ortho: CircleDot, 'dry-eye': Droplets, testing: ScanEye, eyewear: Glasses, lenses: Aperture };

/* One large tile, two wide cards beside it, three cards below */
export default function ServicesSection() {
  const items = differentiators.filter((d) => d.featured);
  return (
    <section className="section services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head section-head--split">
          <h2 id="services-title" className="reveal">Services &amp; Eyewear</h2>
          <a className="btn btn--primary reveal" style={{ '--d': '.1s' }} href={links.appointment} target="_blank" rel="noopener">
            <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
          </a>
        </div>
        <ul className="svc">
          {items.map((d, i) => {
            const Icon = ICONS[d.id];
            return (
              <li key={d.id} className={`svc__cell svc__cell--${d.id} reveal`} style={{ '--d': `${(i % 3) * 0.1}s` }}>
                <a className="svc__card" href={d.href}>
                  <span className="svc__media">
                    <span className="svc__photo"><img src={d.image} alt="" width="712" height="410" loading="lazy" decoding="async" /></span>
                    <span className="svc__icon"><Icon size={28} strokeWidth={1.7} aria-hidden="true" /></span>
                  </span>
                  <span className="svc__body">
                    <h3>{d.title}</h3>
                    <span className="svc__text">{d.text}</span>
                    <span className="svc__more">Learn more <ArrowUpRight size={18} aria-hidden="true" /></span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
