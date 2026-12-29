import { ArrowRight, Eye, Glasses, HeartHandshake, Microscope, Stethoscope, Users } from 'lucide-react';
import { about, differentiators } from '../data/content.js';

const ICONS = { stethoscope: Stethoscope, glasses: Glasses, 'heart-handshake': HeartHandshake };
const VALUE_ICONS = { eye: Eye, microscope: Microscope, glasses: Glasses, family: Users, heart: HeartHandshake };
const reasons = differentiators.filter((d) => !d.featured);
/* Photo, title and short line for each card. Titles and short lines are the client document's wording. */
const CARDS = {
  doctors: { title: 'Our Doctors', line: 'Experienced, compassionate optometrists', src: '/images/about/team-2000.webp', alt: 'The Village Eyecare doctors together in the optical', pos: '50% 22%' },
  lab: { title: 'On-Site Lab', line: 'Precision lenses, faster delivery', src: '/images/about/why-lab.webp', alt: 'The lens-cutting machine in the Village Eyecare on-site lab', pos: '62% 50%' },
  community: { title: 'Our Community', line: 'Proudly serving Chicago for over 50 years', src: '/images/about/why-community.webp', alt: 'A smiling patient behind an eye-testing instrument', pos: '50% 55%' },
};

export default function AboutSection() {
  return (
    <section className="about" aria-labelledby="about-title">
      {/* Welcome, laid out as in the client's homepage document: centred title,
          the owners' photo on the left, text on the right, five values below. No motion. */}
      <div className="welcome">
        <div className="container">
          <h2 id="about-title" className="welcome__title"><span><b>{about.title[0]}</b> {about.title[1]}</span></h2>
          <div className="welcome__grid">
            <figure className="welcome__photo">
              <img src="/images/about/dr-sood-dr-sarai-2026.webp" alt={about.imageSmallAlt} width="900" height="900" loading="lazy" decoding="async" />
            </figure>
            <div className="welcome__copy">
              <p className="welcome__eyebrow">{about.eyebrow}</p>
              <h3 className="welcome__sub">{about.subtitle}</h3>
              {about.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
          <ul className="values" aria-label="What we offer">
            {about.values.map((v) => {
              const Icon = VALUE_ICONS[v.icon];
              return (
                <li key={v.label} className="values__item">
                  <Icon size={38} strokeWidth={1.5} aria-hidden="true" />
                  {v.label}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Why Choose: centred title and tagline, then three photo cards, as in the client's document.
          The six services it also lists sit in "Services & Eyewear" just below, so they are not repeated here. */}
      <div className="why">
        <div className="container">
          <h2 className="welcome__title why__title"><span><b>Why Choose</b> Village Eyecare?</span></h2>
          <p className="why__tag"><span>Expert care</span><span>Advanced technology</span><span>Personalized service</span></p>
          <ul className="why__grid">
            {reasons.map((d, n) => {
              const Icon = ICONS[d.icon];
              const card = CARDS[d.id];
              return (
                <li key={d.id} className="why__card">
                  <a href={d.href}>
                    <img src={card.src} alt={card.alt} style={{ objectPosition: card.pos }} width="900" height="1000" loading="lazy" decoding="async" />
                    <span className="why__panel">
                      <span className="why__icon"><Icon size={26} strokeWidth={1.6} aria-hidden="true" /></span>
                      <h3>{card.title}</h3>
                      <span className="why__line">{card.line}</span>
                      <span className="why__text">{d.text}</span>
                      <span className="why__more">Learn more <ArrowRight size={17} aria-hidden="true" /></span>
                    </span>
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
