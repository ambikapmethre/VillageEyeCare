import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Scroll-snap carousel controller. The track is a native horizontal scroller
 * (swipe / trackpad / keyboard friendly); buttons and dots drive it.
 */
export function useCarousel() {
  const trackRef = useRef(null);
  const [state, setState] = useState({ page: 0, pages: 1, canPrev: false, canNext: false });

  const measure = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const items = [...t.children];
    if (!items.length) return;
    const step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : t.clientWidth;
    const visible = Math.max(1, Math.round(t.clientWidth / step));
    const pages = Math.max(1, items.length - visible + 1);
    const page = Math.min(pages - 1, Math.round(t.scrollLeft / step));
    const max = t.scrollWidth - t.clientWidth;
    setState({ page, pages, canPrev: t.scrollLeft > 4, canNext: t.scrollLeft < max - 4 });
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return undefined;
    measure();
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    t.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    return () => {
      t.removeEventListener('scroll', onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [measure]);

  const goTo = useCallback((i) => {
    const t = trackRef.current;
    if (!t) return;
    const items = [...t.children];
    const target = items[Math.max(0, Math.min(items.length - 1, i))];
    if (target) t.scrollTo({ left: target.offsetLeft - items[0].offsetLeft, behavior: 'smooth' });
  }, []);

  const next = useCallback(() => goTo(state.page + 1), [goTo, state.page]);
  const prev = useCallback(() => goTo(state.page - 1), [goTo, state.page]);

  return { trackRef, ...state, next, prev, goTo };
}
