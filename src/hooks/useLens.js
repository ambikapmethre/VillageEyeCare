import { useEffect, useRef } from 'react';

/** Eases --gx / --gy (px) on the element: the glasses glide in from the side,
 *  then lean towards the pointer. Runs only while something is moving. */
export function useLens({ from = [190, -46], reach = [34, 26], ease = 0.055 } = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const set = (x, y) => {
      el.style.setProperty('--gx', `${x.toFixed(2)}px`);
      el.style.setProperty('--gy', `${y.toFixed(2)}px`);
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      set(0, 0);
      return undefined;
    }
    const small = window.innerWidth < 1000;
    let [x, y] = small ? from.map((v) => v * 0.45) : from;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      const done = Math.abs(tx - x) < 0.05 && Math.abs(ty - y) < 0.05;
      if (done) { x = tx; y = ty; }
      set(x, y);
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const run = () => { if (!raf) raf = requestAnimationFrame(tick); };
    set(x, y);
    const start = setTimeout(run, 350);

    const hero = el.parentElement;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2 * reach[0];
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2 * reach[1];
      run();
    };
    const onLeave = () => { tx = 0; ty = 0; run(); };
    if (fine) {
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
    }
    return () => {
      clearTimeout(start);
      cancelAnimationFrame(raf);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return ref;
}
