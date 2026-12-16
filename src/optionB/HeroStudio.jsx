import { ArrowUpRight, CalendarCheck, MessageSquareText, Phone } from 'lucide-react';
import { contact, hero, links, locations } from '../data/content.js';
import { useGlassLens } from '../hooks/useGlassLens.js';

/* Iris ticks around the orange disc, like the scale on an optical instrument */
const TICKS = Array.from({ length: 120 }, (_, i) => i * 3);

export default function HeroStudio() {
  const { stageRef, lensRef } = useGlassLens();
  const showLocation = (i) => window.dispatchEvent(new CustomEvent('vce:location', { detail: i }));
  return (
    <section className="hx hero-bare" aria-labelledby="hero-title">
      {/* Layers back to front: iris, headline, people, glass lens, text */}
      <div className="hx__stage" ref={stageRef}>
        <div className="hx__scene">
          <span className="hx__iris" data-layer="iris" aria-hidden="true" />
          <svg className="hx__scale" viewBox="-200 -200 400 400" aria-hidden="true" focusable="false">
            <g className="hx__ticks">
              {TICKS.map((a) => <path key={a} d={a % 15 ? 'M0-112V-115.5' : 'M0-110V-118'} transform={`rotate(${a})`} />)}
            </g>
            <circle r="136" /><circle r="164" /><circle r="196" />
          </svg>
          <img
            className="hx__people"
            data-layer="people"
            src="/images/hero/doctor-patient-2600.webp"
            srcSet="/images/hero/doctor-patient-1300.webp 1300w, /images/hero/doctor-patient-2600.webp 2600w"
            sizes="(max-width: 999px) 125vw, 1250px"
            alt="A Village Eyecare optometrist examining a patient’s eyes with a slit lamp"
            width="2600"
            height="1890"
            fetchpriority="high"
          />
        </div>
        <h1 id="hero-title" className="hx__title">
          <span className="hx__line hx__line--strong"><span data-layer="line">{hero.title[0]}</span></span>{' '}
          <span className="hx__line"><span data-layer="line">{hero.title[1]}</span></span>
        </h1>
        <canvas className="hx__lens" ref={lensRef} aria-hidden="true" />
        <div className="hx__text">
          <p className="hx__lead">{hero.lead}</p>
          <a className="hx__cta" href={links.appointment} target="_blank" rel="noopener">
            <CalendarCheck size={20} aria-hidden="true" />
            <span>Make an Appointment</span>
            <i aria-hidden="true"><ArrowUpRight size={22} /></i>
          </a>
          <p className="hx__contact">
            <a className="hx__phone" href={links.phone}>{contact.phoneDisplay}</a>
            <span className="call-text"><a href={links.phone}><Phone size={17} aria-hidden="true" />Call</a> or <a href={links.sms}><MessageSquareText size={17} aria-hidden="true" />Text</a></span>
          </p>
        </div>
      </div>

      <nav className="hx__places" aria-label={hero.locationsTitle}>
        <p>{hero.locationsTitle}</p>
        <ul>
          {locations.map((l, i) => (
            <li key={l.name}>
              <a href="#locations" onClick={() => showLocation(i)}>
                <strong>{l.name}</strong>
                <span>{l.street}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
