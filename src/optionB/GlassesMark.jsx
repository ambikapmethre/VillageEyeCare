/* The practice's glasses, after the sign above its door. Drawn as one half in a
   900 x 360 box and mirrored, so every use shares the same shape. */
export const LENS =
  'M62 94C62 74 78 62 112 58C190 48 290 50 350 60C380 66 392 80 390 106C386 180 366 260 330 294C300 320 250 326 205 324C150 322 110 304 90 260C72 220 62 150 62 94Z';
export const HALF =
  'M8 46C6 36 14 29 28 27C110 15 300 11 392 35C418 42 434 48 451 48L451 86C434 87 422 98 415 124C405 202 389 282 347 318C313 346 255 350 203 348C140 346 96 326 72 276C52 230 45 164 41 114C39 94 22 88 14 77C8 68 9 56 8 46Z';
export const MIRROR = 'translate(900 0) scale(-1 1)';

export default function GlassesMark({ className }) {
  return (
    <svg className={className} viewBox="0 0 900 360" aria-hidden="true" focusable="false">
      <path d={HALF + LENS} fillRule="evenodd" fill="currentColor" />
      <path d={HALF + LENS} fillRule="evenodd" fill="currentColor" transform={MIRROR} />
    </svg>
  );
}
