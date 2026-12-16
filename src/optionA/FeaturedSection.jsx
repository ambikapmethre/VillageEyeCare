import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { banners, links } from './content.js';

const pad = (n) => String(n).padStart(2, '0');

/* The homepage promotional banners: live text (same wording as the original
   artwork) beside the client's photo. */
export default function FeaturedSection() {
  const [i, setI] = useState(0);
  const go = (n) => setI((n + banners.length) % banners.length);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  };

  return (
    <section className="section featured" aria-labelledby="featured-title">
      <div className="container featured__grid">
        <div className="featured__intro">
          <span className="eyebrow reveal">Featured</span>
          <h2 id="featured-title" className="reveal" style={{ '--d': '.08s' }}>Explore Village Eyecare</h2>
          <div className="featured__controls reveal" style={{ '--d': '.16s' }}>
            <span className="featured__count" aria-live="polite">
              <strong>{pad(i + 1)}</strong> / {pad(banners.length)}
            </span>
            <div className="carousel-nav">
              <button type="button" className="icon-btn" onClick={() => go(i - 1)} aria-label="Previous feature">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" className="icon-btn" onClick={() => go(i + 1)} aria-label="Next feature">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="featured__progress" aria-hidden="true">
            <span style={{ width: `${((i + 1) / banners.length) * 100}%` }} />
          </div>
          <a className="btn btn--dark featured__cta reveal" style={{ '--d': '.22s' }} href={links.appointment} target="_blank" rel="noopener">
            Make an Appointment
          </a>
        </div>

        <div
          className="featured__stage reveal reveal--right"
          role="region"
          aria-roledescription="carousel"
          aria-label="Village Eyecare highlights"
          tabIndex={0}
          onKeyDown={onKey}
        >
          <div className="featured__frame">
            {banners.map((b, n) => (
              <a
                key={b.title}
                href={b.href}
                className={`featured__slide${n === i ? ' is-active' : ''}`}
                aria-hidden={n !== i}
                tabIndex={n === i ? 0 : -1}
              >
                <span className="featured__text">
                  <h3 className="featured__title">{b.title}</h3>
                  {b.text && <span className="featured__desc">{b.text}</span>}
                  {b.list && (
                    <ul className="featured__list">
                      {b.list.map((l) => <li key={l}><MapPin size={16} aria-hidden="true" />{l}</li>)}
                    </ul>
                  )}
                  {b.logos && (
                    <img className="featured__logos" src={b.logos.src} alt={b.logos.alt} width={b.logos.w} height={b.logos.h} loading="lazy" decoding="async" />
                  )}
                </span>
                <span className={`featured__photo featured__photo--${b.photo.fit}`}>
                  <img src={b.photo.src} alt="" width={b.photo.w} height={b.photo.h} loading="lazy" decoding="async" />
                </span>
                <span className="featured__open" aria-hidden="true"><ArrowUpRight size={20} /></span>
              </a>
            ))}
          </div>
          <div className="featured__dots">
            {banners.map((b, n) => (
              <button
                key={b.title}
                type="button"
                aria-current={n === i ? 'true' : undefined}
                aria-label={`Highlight ${n + 1}`}
                className={`featured__dot${n === i ? ' is-active' : ''}`}
                onClick={() => go(n)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
