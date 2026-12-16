import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarCheck, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import GlassesMark from './GlassesMark.jsx';
import { comingSoon, links, locations } from '../data/content.js';

const mapsUrl = (l) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Village Eyecare ${l.street} ${l.city}`)}`;

/* Five open locations + Elmhurst (coming soon) in one list */
const ITEMS = [
  ...locations.map((l) => ({ ...l, key: l.name })),
  { ...comingSoon, key: comingSoon.name, soon: true },
];

function LocationCard({ loc }) {
  if (loc.soon) {
    return (
      <div className="lcard lcard--soon">
        {/* no shop photo yet: the practice's glasses on orange */}
        <div className="lcard__photo lcard__photo--soon" aria-hidden="true"><GlassesMark /></div>
        <div className="lcard__body">
          <span className="lcard__badge">{loc.status}</span>
          <h3 className="lcard__name">{loc.name}</h3>
          <p className="lcard__soon-text">{loc.text}</p>
          <div className="lcard__actions">
            <a className="btn btn--primary" href={links.appointment} target="_blank" rel="noopener">
              <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
            </a>
          </div>
        </div>
      </div>
    );
  }
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  return (
    <div className="lcard">
      <img className="lcard__photo" src={loc.photo.src} alt={`Village Eyecare ${loc.name} storefront`} style={{ objectPosition: loc.photo.pos }} decoding="async" />
      <div className="lcard__body">
        <h3 className="lcard__name">
          <a href={loc.href} title={loc.title}>{loc.name}</a>
        </h3>
        <address className="lcard__addr"><MapPin size={17} aria-hidden="true" />{loc.street}, {loc.city}</address>

        <div className="lcard__grid">
          <div className="lcard__block">
            <span className="lcard__label"><Phone size={15} aria-hidden="true" /> Phone</span>
            <a href={loc.tel} className="lcard__phone">{loc.phone}</a>
            <div className="lcard__actions">
              <a className="btn btn--primary" href={links.appointment} target="_blank" rel="noopener">
                <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
              </a>
              <a className="lcard__dir" href={mapsUrl(loc)} target="_blank" rel="noopener">
                <Navigation size={15} aria-hidden="true" /> Directions
              </a>
              <a className="lcard__more" href={loc.href} aria-label={`${loc.name} location details`}>
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="lcard__block">
            <span className="lcard__label"><Clock size={15} aria-hidden="true" /> Hours</span>
            <ul className="lcard__hours">
              {loc.hours.map(([day, time]) => (
                <li key={day} className={day === today ? 'is-today' : undefined}>
                  <span>{day}</span>
                  <span className={time === 'Closed' ? 'is-closed' : undefined}>{time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LocationsSection() {
  const [active, setActive] = useState(0);
  /* the location names in the hero open their own card here */
  useEffect(() => {
    const onPick = (e) => setActive(e.detail);
    window.addEventListener('vce:location', onPick);
    return () => window.removeEventListener('vce:location', onPick);
  }, []);
  /* fetch all shop photos when the section comes near, so they change without a gap */
  const root = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      locations.forEach((l) => { new Image().src = l.photo.src; });
      io.disconnect();
    }, { rootMargin: '600px' });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);
  const current = ITEMS[active];

  const onKey = (e) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + ITEMS.length) % ITEMS.length;
    setActive(next);
    document.getElementById(`loc-tab-${next}`)?.focus();
  };

  return (
    <section ref={root} className="section locations" aria-labelledby="locations-title" id="locations">
      <GlassesMark className="locations__mark" />
      <div className="container locations__inner">
        <div className="locations__head">
          <h2 id="locations-title" className="reveal">Our Five Locations in Chicago</h2>
          <a className="btn btn--outline reveal" style={{ '--d': '.16s' }} href={links.locations}>
            View all locations <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="locs">
          <div className="locs__list reveal" role="group" aria-label="Village Eyecare locations" onKeyDown={onKey}>
            {ITEMS.map((l, i) => (
              <Fragment key={l.key}>
              <button
                id={`loc-tab-${i}`}
                type="button"
                aria-expanded={i === active}
                aria-controls="loc-panel"
                className={`locs__item${i === active ? ' is-active' : ''}${l.soon ? ' locs__item--soon' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <MapPin className="locs__pin" size={24} strokeWidth={1.7} aria-hidden="true" />
                <span className="locs__text">
                  <span className="locs__name">{l.name}</span>
                  <span className="locs__street">{l.soon ? l.status : l.street}</span>
                </span>
                <span className="locs__go" aria-hidden="true"><ArrowRight size={18} /></span>
              </button>
              {/* phones / tablets: the card opens under its own item */}
              {i === active && (
                <div className="locs__inline" key={`inline-${l.key}`}>
                  <div className="locs__swap"><LocationCard loc={l} /></div>
                </div>
              )}
              </Fragment>
            ))}
          </div>

          <div
            id="loc-panel"
            className="locs__panel reveal"
            style={{ '--d': '.12s' }}
          >
            <div key={current.key} className="locs__swap">
              <LocationCard loc={current} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
