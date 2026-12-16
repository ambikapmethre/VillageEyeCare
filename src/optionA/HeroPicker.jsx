import { useState } from 'react';
import { heroOptions } from './content.js';

/* Review tool: compare hero photos, with or without the colour shadow */
export default function HeroPicker({ current, onPick, shade, onShade }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`hero-picker${open ? ' is-open' : ''}`}>
      <button type="button" className="hero-picker__toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        Hero image {open ? '×' : '▸'}
      </button>
      {open && (
        <label className="hero-picker__shade">
          <input type="checkbox" checked={shade} onChange={(e) => onShade(e.target.checked)} />
          <span>Colour shadow over photo</span>
        </label>
      )}
      {open && (
        <ul className="hero-picker__list">
          {heroOptions.map((o, i) => (
            <li key={o.id}>
              <button type="button" aria-pressed={current === o.id} onClick={() => onPick(o.id)}>
                <img src={o.src} alt="" width="64" height="44" />
                <span>{i + 1}. {o.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function useHeroChoice() {
  const initial = new URLSearchParams(window.location.search).get('hero');
  const [id, setId] = useState(heroOptions.some((o) => o.id === initial) ? initial : heroOptions[0].id);
  const pick = (next) => {
    setId(next);
    const url = new URL(window.location.href);
    url.searchParams.set('hero', next);
    window.history.replaceState(null, '', url);
  };
  return [heroOptions.find((o) => o.id === id), pick];
}

export function useHeroShade() {
  const [shade, setShade] = useState(new URLSearchParams(window.location.search).get('shade') !== 'off');
  const change = (on) => {
    setShade(on);
    const url = new URL(window.location.href);
    if (on) url.searchParams.delete('shade'); else url.searchParams.set('shade', 'off');
    window.history.replaceState(null, '', url);
  };
  return [shade, change];
}
