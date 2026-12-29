import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, MessageSquareText, Pause, Phone, Play } from 'lucide-react';
import { contact, heroSlides as slides, heroStats, links, locations } from '../data/content.js';

/* The seven live homepage banners: a photo that fills the right side and fades into
   the page behind the text. The small line of the current slide is the timer: when
   it is full, the next slide comes. */
export default function HeroSlides() {
  const root = useRef(null);
  const touch = useRef(null);
  const [{ active, last, turn }, setPos] = useState({ active: 0, last: null, turn: 0 });
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(true);

  const go = (to) => setPos((p) => {
    const n = (to(p.active) + slides.length) % slides.length;
    return n === p.active ? p : { active: n, last: p.active, turn: p.turn + 1 };
  });
  const next = () => go((n) => n + 1);
  const prev = () => go((n) => n - 1);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)();
  };

  return (
    <section
      ref={root}
      className={`hs hero-bare${playing ? '' : ' is-stopped'}${seen ? '' : ' is-away'}`}
      aria-roledescription="carousel"
      aria-label="Village Eyecare"
    >
      <div
        className="hs__stage"
        onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={onTouchEnd}
      >
        <div className="hs__slides" aria-live={playing ? 'off' : 'polite'}>
          {slides.map((s, n) => {
            const Title = n ? 'h2' : 'h1';
            const on = n === active;
            return (
              <div
                key={s.lines[0]}
                className={`hs__slide${on ? ' is-active' : ''}${n === last ? ' is-last' : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${n + 1} of ${slides.length}`}
                inert={on ? undefined : ''}
              >
                <img
                  className="hs__photo"
                  src={`/images/hero/scene-${s.scene}.webp`}
                  srcSet={`/images/hero/scene-${s.scene}-sm.webp 1000w, /images/hero/scene-${s.scene}.webp ${s.w}w`}
                  sizes="(max-width: 999px) 130vw, 90vw"
                  width={s.w}
                  height={s.h}
                  alt={s.alt}
                  fetchpriority={n ? 'low' : 'high'}
                  draggable="false"
                  onClick={next}
                  style={{ objectPosition: s.pos }}
                />
                <div className="hs__text">
                  {s.eyebrow && <p className="hs__eyebrow">{s.eyebrow}</p>}
                  <Title className={`hs__title${s.lines.length > 3 ? ' hs__title--long' : ''}`}>
                    {s.lines.map((l, i) => <span key={l} className={i >= s.lines.length - (s.accent || 1) ? 'is-accent' : undefined}><b style={{ '--i': i }}>{l}</b>{' '}</span>)}
                  </Title>
                  {s.text && <p className="hs__lead">{s.text}</p>}
                  {s.logos && <img className="hs__logos" src={s.logos.src} alt={s.logos.alt} width={s.logos.w} height={s.logos.h} />}
                  {s.places && (
                    <ul className="hs__places">
                      {locations.map((l, i) => (
                        <li key={l.name}>
                          <a href="#locations" onClick={() => window.dispatchEvent(new CustomEvent('vce:location', { detail: i }))}>
                            <MapPin size={17} aria-hidden="true" />{l.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="hs__actions">
                    <a className="hs__cta" href={links.appointment} target="_blank" rel="noopener">
                      <span>Make an Appointment</span><i aria-hidden="true"><ArrowRight size={20} /></i>
                    </a>
                    <p className="hs__call">
                      <a href={links.phone}>{contact.phoneDisplay}</a>
                      <span className="call-text"><a href={links.phone}><Phone size={17} aria-hidden="true" />Call</a> or <a href={links.sms}><MessageSquareText size={17} aria-hidden="true" />Text</a></span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hs__nav">
          {slides.map((s, n) => (
            <button key={s.lines[0]} type="button" aria-label={s.lines.join(' ')} aria-current={n === active ? 'true' : undefined} onClick={() => go(() => n)}>
              <i aria-hidden="true">{n === active && <b key={turn} onAnimationEnd={next} />}</i>
            </button>
          ))}
          <button type="button" className="hs__play" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slides' : 'Play slides'}>
            {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          </button>
          <button type="button" className="hs__arrow" onClick={prev} aria-label="Previous slide"><ChevronLeft size={22} aria-hidden="true" /></button>
          <button type="button" className="hs__arrow" onClick={next} aria-label="Next slide"><ChevronRight size={22} aria-hidden="true" /></button>
        </div>
      </div>

      {/* Info bar: the same on every slide, over the bottom edge of the hero */}
      <div className="hs__stats-wrap">
        <ul className="hs__stats" aria-label="Village Eyecare in numbers">
          {heroStats.map((s) => (
            <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
