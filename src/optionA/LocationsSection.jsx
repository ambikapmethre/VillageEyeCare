import { Fragment, useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarCheck, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { comingSoon, links, locations } from './content.js';

const mapsUrl = (l) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Village Eyecare ${l.street} ${l.city}`)}`;
const pad = (n) => String(n).padStart(2, '0');

/* Review switch for the background (?locbg=…) */
const BGS = [
  { id: 'storefront', label: 'Current' },
  { id: 'plain', label: 'Plain grey' },
  { id: 'frames', label: 'Frames' },
  { id: 'orange', label: 'Orange' },
  { id: 'light', label: 'Light' },
];
const bgFromUrl = () => {
  const id = new URLSearchParams(window.location.search).get('locbg');
  return BGS.some((b) => b.id === id) ? id : 'storefront';
};

/* Five open locations + Elmhurst (coming soon) in one list */
const ITEMS = [
  ...locations.map((l) => ({ ...l, key: l.name })),
  { ...comingSoon, key: comingSoon.name, soon: true },
];

function LocationCard({ loc, index }) {
  if (loc.soon) {
    return (
      <div className="lcard lcard--soon">
        <div className="lcard__top">
          <span className="lcard__icon lcard__icon--soon" aria-hidden="true"><MapPin size={28} strokeWidth={1.9} /></span>
          <span className="lcard__badge">{loc.status}</span>
        </div>
        <h3 className="lcard__name">{loc.name}</h3>
        <p className="lcard__soon-text">{loc.text}</p>
        <div className="lcard__actions">
          <a className="btn btn--primary" href={links.appointment} target="_blank" rel="noopener">
            <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
          </a>
        </div>
      </div>
    );
  }
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  return (
    <div className="lcard">
      <div className="lcard__top">
        <span className="lcard__icon" aria-hidden="true"><MapPin size={28} strokeWidth={1.9} /></span>
        <span className="lcard__num" aria-hidden="true">{pad(index + 1)}</span>
      </div>
      <h3 className="lcard__name">
        <a href={loc.href} title={loc.title}>{loc.name}</a>
      </h3>
      <address className="lcard__addr">{loc.street}<br />{loc.city}</address>

      <div className="lcard__grid">
        <div className="lcard__block">
          <span className="lcard__label"><Phone size={15} aria-hidden="true" /> Phone</span>
          <a href={loc.tel} className="lcard__phone">{loc.phone}</a>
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
  );
}

export default function LocationsSection() {
  const [active, setActive] = useState(0);
  const [bg, setBg] = useState(bgFromUrl);
  const chooseBg = (id) => {
    setBg(id);
    const url = new URL(window.location.href);
    url.searchParams.set('locbg', id);
    window.history.replaceState(null, '', url);
  };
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
    <section className={`section locations locations--${bg}${bg === 'light' ? '' : ' on-dark'}`} aria-labelledby="locations-title" id="locations">
      <div className="locations__bg" aria-hidden="true" />
      <div className="container locations__inner">
        <div className="variant-switch locations__switch" role="group" aria-label="Locations background option">
          {BGS.map((b) => (
            <button key={b.id} type="button" aria-pressed={bg === b.id} onClick={() => chooseBg(b.id)}>
              {b.label}
            </button>
          ))}
        </div>
        <div className="locations__head">
          <div>
            <span className="eyebrow eyebrow--on-dark reveal">Locations</span>
            <h2 id="locations-title" className="reveal" style={{ '--d': '.08s' }}>Our five locations in Chicago</h2>
          </div>
          <a className="btn btn--outline-light reveal" style={{ '--d': '.16s' }} href={links.locations}>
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
                <span className="locs__num">{pad(i + 1)}</span>
                <span className="locs__text">
                  <span className="locs__name">{l.name}</span>
                  <span className="locs__street">{l.soon ? l.status : l.street}</span>
                </span>
                <span className="locs__go" aria-hidden="true"><ArrowRight size={18} /></span>
              </button>
              {/* phones / tablets: the card opens under its own item */}
              {i === active && (
                <div className="locs__inline" key={`inline-${l.key}`}>
                  <div className="locs__swap"><LocationCard loc={l} index={i} /></div>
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
              <LocationCard loc={current} index={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
