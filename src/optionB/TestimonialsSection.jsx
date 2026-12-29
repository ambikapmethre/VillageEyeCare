import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { links, testimonials } from '../data/content.js';
import { useCarousel } from '../hooks/useCarousel.js';
import CarouselDots from '../components/CarouselDots.jsx';

/* Longest (most detailed) reviews first */
const ORDERED = [...testimonials].sort((a, b) => b.text.length - a.text.length);

const LONG = 150; /* longer reviews get a Read more button */

function QuoteMark() {
  return (
    <svg className="t-card__quote" width="34" height="28" viewBox="0 0 34 28" aria-hidden="true">
      <path d="M0 28V16.2C0 6.9 4.6 1.5 13.7 0l1.5 3.9C10.4 5.3 8 8.2 8 12.6h6.6V28H0zm18.8 0V16.2C18.8 6.9 23.4 1.5 32.5 0L34 3.9c-4.8 1.4-7.2 4.3-7.2 8.7h6.6V28H18.8z" fill="currentColor" />
    </svg>
  );
}

function TestimonialCard({ t }) {
  const [open, setOpen] = useState(false);
  const long = t.text.length > LONG;
  const id = `t-${t.name.replace(/\W/g, '')}`;
  return (
    <figure className="t-item">
      <div className="t-card">
        <QuoteMark />
        <div className="t-card__body">
          <blockquote id={id} className={`t-card__text${long ? (open ? ' is-open' : ' is-clamped') : ''}`} tabIndex={open ? 0 : undefined}>
            <p>“{t.text}”</p>
          </blockquote>
          {long && (
            <button type="button" className="t-card__more" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
              {open ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>
        <figcaption className="t-author">
          <span className="t-author__avatar" aria-hidden="true">{t.name.charAt(0)}</span>
          <span className="t-author__name">{t.name}</span>
          <div className="t-card__stars" role="img" aria-label={`${t.rating} out of 5 stars`}>
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} size={17} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            ))}
          </div>
        </figcaption>
      </div>
    </figure>
  );
}

export default function TestimonialsSection() {
  const c = useCarousel();
  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-head section-head--split">
          <h2 id="testimonials-title" className="reveal">Patient Testimonials</h2>
          <div className="testimonials__side">
            <a className="testimonials__all reveal" style={{ '--d': '.16s' }} href={links.testimonials}>
              Read all testimonials <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="carousel-nav reveal" style={{ '--d': '.2s' }}>
              <button type="button" className="icon-btn icon-btn--dark" onClick={c.prev} disabled={!c.canPrev} aria-label="Previous testimonials">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" className="icon-btn icon-btn--dark" onClick={c.next} disabled={!c.canNext} aria-label="Next testimonials">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="t-track reveal" style={{ '--d': '.15s' }} ref={c.trackRef} tabIndex={0} aria-label="Patient testimonials" role="region">
          {ORDERED.map((t) => <TestimonialCard key={t.name} t={t} />)}
        </div>
        <CarouselDots pages={c.pages} page={c.page} goTo={c.goTo} label="testimonials" />
      </div>
    </section>
  );
}
