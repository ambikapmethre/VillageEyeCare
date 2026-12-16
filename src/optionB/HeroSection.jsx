import { CalendarCheck, MapPin, MessageSquareText, Phone } from 'lucide-react';
import { contact, hero, links, locations } from '../data/content.js';
import { useLens } from '../hooks/useLens.js';
import { HALF, LENS, MIRROR } from './GlassesMark.jsx';

/* The exam room is out of focus; the glasses bring doctor and patient into focus.
   They glide in on load and lean towards the pointer (useLens sets --gx / --gy). */
function LensScene() {
  const ref = useLens();
  const { photo } = hero;
  return (
    <div className="hero__scene" ref={ref}>
      <div className="hero__stage">
        <img className="hero__blur" src={photo.blur} alt="" width="600" height="400" decoding="async" />
        <div className="glasses">
          <div className="glasses__view">
            <img
              className="glasses__photo"
              src={photo.src}
              srcSet={`${photo.srcSmall} 1400w, ${photo.src} 2400w`}
              sizes="(max-width: 999px) 148vw, 1500px"
              alt={photo.alt}
              width="2400"
              height="1600"
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <svg className="glasses__frame" viewBox="0 0 900 360" aria-hidden="true" focusable="false">
            <defs>
              <clipPath id="hero-lenses" clipPathUnits="objectBoundingBox">
                <path d={LENS} transform="scale(.00111111 .00277778)" />
                <path d={LENS} transform={`scale(.00111111 .00277778) ${MIRROR}`} />
              </clipPath>
              <linearGradient id="hero-glare" x1="0" y1="0" x2="1" y2=".9">
                <stop offset="0" stopColor="#fff" stopOpacity=".3" />
                <stop offset=".3" stopColor="#fff" stopOpacity=".05" />
                <stop offset=".305" stopColor="#fff" stopOpacity="0" />
                <stop offset=".8" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#fff" stopOpacity=".16" />
              </linearGradient>
              <linearGradient id="hero-rim" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity=".5" />
                <stop offset=".22" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[undefined, MIRROR].map((side) => (
              <g key={side || 'left'} transform={side}>
                <path d={LENS} fill="url(#hero-glare)" />
                <path className="glasses__rim" d={HALF + LENS} fillRule="evenodd" />
                <path className="glasses__bevel" d="M16 44C20 36 30 33 46 31C130 20 300 17 390 41C416 48 434 54 451 54" stroke="url(#hero-rim)" />
                <path className="glasses__edge" d={LENS} />
                <path className="glasses__pin" d="M24 50l13 -2M26 62l13 -2" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const showLocation = (i) => window.dispatchEvent(new CustomEvent('vce:location', { detail: i }));
  return (
    <section className="hero" aria-labelledby="hero-title">
      <LensScene />
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line hero__line--strong"><span style={{ '--d': '.15s' }}>{hero.title[0]}</span></span>{' '}
            <span className="hero__line"><span style={{ '--d': '.28s' }}>{hero.title[1]}</span></span>
          </h1>
          <p className="hero__lead hero-in" style={{ '--d': '.5s' }}>{hero.lead}</p>
          <div className="hero__actions hero-in" style={{ '--d': '.62s' }}>
            <a className="btn btn--primary btn--lg" href={links.appointment} target="_blank" rel="noopener">
              <CalendarCheck size={20} aria-hidden="true" /> Make an Appointment
            </a>
            <p className="hero__contact">
              <a className="hero__phone" href={links.phone}>{contact.phoneDisplay}</a>
              <span className="call-text"><a href={links.phone}><Phone size={17} aria-hidden="true" />Call</a> or <a href={links.sms}><MessageSquareText size={17} aria-hidden="true" />Text</a></span>
            </p>
          </div>
        </div>
      </div>

      <nav className="hero__rail" aria-label={hero.locationsTitle}>
        <div className="container hero__rail-inner">
          <p className="hero__rail-title">{hero.locationsTitle}</p>
          <ul>
            {locations.map((l, i) => (
              <li key={l.name}>
                <a href="#locations" onClick={() => showLocation(i)}>
                  <MapPin size={17} aria-hidden="true" /> {l.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  );
}
