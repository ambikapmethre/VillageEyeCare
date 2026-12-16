export default function CarouselDots({ pages, page, goTo, label, dark = false }) {
  if (pages < 2) return null;
  return (
    <div className={`dots${dark ? ' dots--dark' : ''}`}>
      {Array.from({ length: pages }).map((_, i) => (
        <button
          key={i}
          type="button"
          className={`dots__dot${i === page ? ' is-active' : ''}`}
          aria-label={`Show ${label} ${i + 1} of ${pages}`}
          aria-current={i === page ? 'true' : undefined}
          onClick={() => goTo(i)}
        />
      ))}
    </div>
  );
}
