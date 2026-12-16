import { useState } from 'react';
import { ArrowRight, Glasses, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';
import { about, differentiators, doctors, stats } from '../data/content.js';
import TrustStats from './TrustStats.jsx';

const ICONS = { stethoscope: Stethoscope, glasses: Glasses, 'heart-handshake': HeartHandshake };
/* Large photos for "Why Choose Us?", by the id of the reason */
const reasons = differentiators.filter((d) => !d.featured);
const PHOTOS = [
  { src: about.image, alt: about.imageAlt, pos: '58% 30%' },
  { src: '/images/about/why-lab.webp', alt: 'The lens-cutting machine in the Village Eyecare on-site lab', pos: '60% 50%' },
  { src: '/images/about/why-community.webp', alt: 'A smiling patient behind an eye-testing instrument', pos: '50% 60%' },
];

export default function AboutSection() {
  const [active, setActive] = useState(0);
  /* in photo order: Dr. Sood left, Dr. Sarai right */
  const owners = doctors.filter((d) => d.role.startsWith('Owner')).sort((a) => (a.name.includes('Sood') ? -1 : 1));
  return (
    <section className="about" aria-labelledby="about-title">
      {/* Poster: giant "Welcome" on the wall, the owners in front of it */}
      <div className="about__poster">
        <h2 id="about-title" className="about__title">
          <span className="about__giant">{about.title[0]}</span>{' '}
          <span className="about__name reveal">{about.title[1]}</span>
        </h2>
        <div className="about__people reveal">
          <img
            src="/images/about/owners-cutout-1700.webp"
            srcSet="/images/about/owners-cutout-900.webp 900w, /images/about/owners-cutout-1700.webp 1700w"
            sizes="(max-width: 999px) 100vw, 60vw"
            alt={about.imageSmallAlt}
            width="1700"
            height="1457"
            loading="lazy"
            decoding="async"
          />
          {owners.map((d) => (
            <a key={d.name} className="about__owner" href={d.href}><strong>{d.name}</strong><span>{d.role}</span></a>
          ))}
        </div>
        <div className="about__copy">
          {about.paragraphs.map((p, i) => <p key={p.slice(0, 20)} className="reveal" style={{ '--d': `${0.1 + i * 0.1}s` }}>{p}</p>)}
          <p className="about__safety reveal" style={{ '--d': '.3s' }}><ShieldCheck size={22} aria-hidden="true" />{about.safety}</p>
        </div>
      </div>

      <div className="container"><TrustStats items={stats} /></div>

      <div className="why">
        <div className="why__photos reveal" aria-hidden="true">
          {PHOTOS.map((p, n) => (
            <img key={p.src} className={n === active ? 'is-active' : undefined} src={p.src} alt="" style={{ objectPosition: p.pos }} loading="lazy" decoding="async" />
          ))}
        </div>
        <div className="why__copy">
          <h3 className="why__title reveal">Why <strong>Choose Us?</strong></h3>
          <ul className="why__list">
            {reasons.map((d, n) => {
              const Icon = ICONS[d.icon];
              return (
                <li key={d.id} className="why__item reveal" data-active={n === active} style={{ '--d': `${n * 0.08}s` }}>
                  <a href={d.href} onMouseEnter={() => setActive(n)} onFocus={() => setActive(n)}>
                    <img className="why__thumb" src={PHOTOS[n].src} alt={PHOTOS[n].alt} style={{ objectPosition: PHOTOS[n].pos }} loading="lazy" decoding="async" />
                    <span className="why__icon"><Icon size={30} strokeWidth={1.6} aria-hidden="true" /></span>
                    <span className="why__body">
                      <h4>{d.title}</h4>
                      <span className="why__text">{d.text}</span>
                    </span>
                    <ArrowRight className="why__arrow" size={24} aria-hidden="true" />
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
