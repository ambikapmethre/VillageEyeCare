import { useState } from 'react';
import HeroSection from './HeroSection.jsx';
import HeroStudio from './HeroStudio.jsx';
import HeroSlides from './HeroSlides.jsx';

const HEROES = [
  { id: 'slides', label: 'Slider', Hero: HeroSlides },
  { id: 'studio', label: 'Lens', Hero: HeroStudio },
  { id: 'glasses', label: 'Glasses', Hero: HeroSection },
];

/* Review switch (?herob=slides|studio|glasses); keep one and drop the others once approved */
export default function Hero() {
  const [id, setId] = useState(() => {
    const v = new URLSearchParams(window.location.search).get('herob');
    return HEROES.some((h) => h.id === v) ? v : 'slides';
  });
  const pick = (v) => {
    const url = new URL(window.location.href);
    url.searchParams.set('herob', v);
    window.history.replaceState(null, '', url);
    setId(v);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const { Hero: Current } = HEROES.find((h) => h.id === id);
  return (
    <>
      <Current />
      <div className="hero-swap" role="group" aria-label="Hero banner design">
        {HEROES.map((h) => (
          <button key={h.id} type="button" aria-pressed={h.id === id} onClick={() => pick(h.id)}>{h.label}</button>
        ))}
      </div>
    </>
  );
}
