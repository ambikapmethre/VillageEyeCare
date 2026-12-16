import { CalendarCheck, MessageSquareText, Phone } from 'lucide-react';
import { contact, hero, links, stats } from './content.js';
import TrustStats from './TrustStats.jsx';
import HeroPicker, { useHeroChoice, useHeroShade } from './HeroPicker.jsx';

export default function HeroSection() {
  const [img, pickImg] = useHeroChoice();
  const [shade, setShade] = useHeroShade();
  return (
    <section className={`hero hero--${img.mode}${img.shade ? ` hero--shade-${img.shade}` : ''}${shade ? '' : ' hero--no-shade'} on-dark`} aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <img
          key={img.id}
          src={img.src}
          alt=""
          width={img.w}
          height={img.h}
          style={img.pos ? { objectPosition: img.pos } : undefined}
          fetchpriority="high"
          decoding="async"
        />
      </div>
      <HeroPicker current={img.id} onPick={pickImg} shade={shade} onShade={setShade} />

      <div className="container hero__inner">
        <div className="hero__widget hero-in" style={{ '--d': '.55s' }}>
          <div className="hero__widget-icons">
            <a href={links.phone} aria-label={`Call ${contact.phoneDisplay}`}><Phone size={18} aria-hidden="true" /></a>
            <a href={links.sms} aria-label={`Text ${contact.phoneDisplay}`}><MessageSquareText size={18} aria-hidden="true" /></a>
          </div>
          <div className="hero__widget-text">
            <a href={links.phone} className="hero__widget-num">{contact.phoneDisplay}</a>
            <span>Call or Text</span>
          </div>
        </div>

        <div className="hero__text">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line hero-in" style={{ '--d': '.1s' }}>{hero.title[0]}</span>{' '}
            <span className="hero__line hero-in" style={{ '--d': '.25s' }}>{hero.title[1]}</span>
          </h1>
          <div className="hero__row hero-in" style={{ '--d': '.45s' }}>
            <a className="btn btn--primary" href={links.appointment} target="_blank" rel="noopener">
              <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
            </a>
            <p className="hero__lead">{hero.lead}</p>
          </div>
        </div>
      </div>

      <span className="sr-only">{img.alt}</span>
      <TrustStats items={stats} />
    </section>
  );
}
