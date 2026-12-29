import { Fragment, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Navigation, Phone } from 'lucide-react';
import GlassesMark from './GlassesMark.jsx';
import { comingSoon, links, locations } from '../data/content.js';

const mapsUrl = (l) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Village Eyecare ${l.street} ${l.city}`)}`;

/* Five open locations + Elmhurst (coming soon) in one list */
const ITEMS = [
  ...locations.map((l) => ({ ...l, key: l.name })),
  { ...comingSoon, key: comingSoon.name, soon: true },
];

/* Monday…Friday with the same times become one line: "Monday – Friday  9am – 6pm" */
const groupHours = (hours) =>
  hours.reduce((rows, [day, time]) => {
    const last = rows[rows.length - 1];
    if (last && last.time === time) last.days.push(day);
    else rows.push({ time, days: [day] });
    return rows;
  }, []);

function LocationPhoto({ loc, ...rest }) {
  if (loc.soon) {
    /* no shop photo yet: the practice's glasses on orange */
    return <div className="lphoto lphoto--soon" {...rest} aria-hidden="true"><GlassesMark /></div>;
  }
  return (
    <img
      className="lphoto" src={loc.photo.src} alt={`Village Eyecare ${loc.name} storefront`}
      style={{ objectPosition: loc.photo.pos }} loading="lazy" decoding="async" {...rest}
    />
  );
}

function LocationInfo({ loc }) {
  if (loc.soon) {
    return (
      <div className="linfo">
        <div className="linfo__top">
          <h3 className="linfo__name">{loc.name}</h3>
          <span className="linfo__badge">{loc.status}</span>
        </div>
        <div className="linfo__foot">
          <p className="linfo__soon">{loc.text}</p>
          <a className="btn btn--primary" href={links.appointment} target="_blank" rel="noopener">Make an Appointment</a>
        </div>
      </div>
    );
  }
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  return (
    <div className="linfo">
      <div className="linfo__top">
        <div>
          <h3 className="linfo__name"><a href={loc.href} title={loc.title}>{loc.name}</a></h3>
          <address className="linfo__addr">{loc.street}, {loc.city}</address>
        </div>
        <ul className="linfo__hours" aria-label="Hours">
          {groupHours(loc.hours).map(({ days, time }) => (
            <li key={days[0]} className={days.includes(today) ? 'is-today' : undefined}>
              <span>{days.length > 1 ? `${days[0]} – ${days[days.length - 1]}` : days[0]}</span>
              <span>{time}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="linfo__foot">
        <a href={loc.tel} className="linfo__phone"><Phone size={20} aria-hidden="true" />{loc.phone}</a>
        <div className="linfo__actions">
          <a className="linfo__dir" href={mapsUrl(loc)} target="_blank" rel="noopener">
            <Navigation size={15} aria-hidden="true" /> Directions
          </a>
          <a className="btn btn--primary" href={links.appointment} target="_blank" rel="noopener">Make an Appointment</a>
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
    <section className="section locations" aria-labelledby="locations-title" id="locations">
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
                  <LocationPhoto loc={l} />
                  <LocationInfo loc={l} />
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
            {/* all photos stay stacked, so hovering the list cross-fades them without a gap */}
            <div className="locs__photos">
              {ITEMS.map((l, i) => <LocationPhoto key={l.key} loc={l} data-on={i === active} aria-hidden={i !== active} />)}
            </div>
            <LocationInfo key={current.key} loc={current} />
          </div>
        </div>
      </div>
    </section>
  );
}
