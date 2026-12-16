import { ArrowUpRight, CalendarCheck, Check, Glasses, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';
import { about, differentiators, links } from './content.js';

const ICONS = { stethoscope: Stethoscope, glasses: Glasses, 'heart-handshake': HeartHandshake };

/* Short highlights quoted from the welcome copy */
const HIGHLIGHTS = [
  'Comprehensive eye care in Chicago for over 50 years',
  'The personal attention you deserve',
  'Proactive with continuing education',
  'The latest in designer eyewear fashion',
];

export default function AboutSection() {
  const compact = differentiators.filter((d) => !d.featured);
  return (
    <section className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <div className="about__text">
            <span className="eyebrow reveal">About Village Eyecare</span>
            <h2 id="about-title" className="reveal" style={{ '--d': '.08s' }}>{about.title}</h2>
            <div className="about__copy reveal" style={{ '--d': '.16s' }}>
              {about.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <ul className="about__checks reveal" style={{ '--d': '.22s' }}>
              {HIGHLIGHTS.map((h) => (
                <li key={h}><Check size={18} strokeWidth={3} aria-hidden="true" />{h}</li>
              ))}
            </ul>
            <div className="about__actions reveal" style={{ '--d': '.28s' }}>
              <a className="btn btn--primary" href={links.appointment} target="_blank" rel="noopener">
                <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
              </a>
              <p className="about__safety"><ShieldCheck size={18} aria-hidden="true" />{about.safety}</p>
            </div>
          </div>

          <div className="about__media">
            <figure className="about__img about__img--main reveal reveal--scale">
              <img src={about.image} alt={about.imageAlt} width="1400" height="933" loading="lazy" decoding="async" />
            </figure>
            <figure className="about__img about__img--small reveal" style={{ '--d': '.25s' }}>
              <img src={about.imageSmall} alt={about.imageSmallAlt} width="900" height="900" loading="lazy" decoding="async" />
            </figure>
          </div>
        </div>

        <div className="expertise">
          <h3 className="expertise__title reveal">Why Choose Us?</h3>
          <ul className="expertise__grid">
            {compact.map((d, i) => {
              const Icon = ICONS[d.icon];
              return (
              <li key={d.id} className="expertise__item reveal" style={{ '--d': `${0.08 * i}s` }}>
                <a href={d.href} className="expertise__link">
                  <span className="expertise__photo">
                    <img src={d.image} alt="" width="356" height="205" loading="lazy" decoding="async" />
                  </span>
                  <span className="expertise__icon"><Icon size={34} strokeWidth={1.6} aria-hidden="true" /></span>
                  <div className="expertise__head">
                    <h4>{d.title}</h4>
                    <ArrowUpRight size={20} className="expertise__arrow" aria-hidden="true" />
                  </div>
                  <span className="expertise__bar" aria-hidden="true"><span /></span>
                  <p className="expertise__text">{d.text}</p>
                </a>
              </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
