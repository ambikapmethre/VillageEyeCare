import { useEffect, useRef } from 'react';

const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';

/* A thick convex lens: magnifies in the middle, bends hard at the rim, with
   soft highlights (no colour split: brand colours only). v runs -1..1 over the canvas;
   the glass fills radius 1/PAD of it. */
const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D scene;
uniform vec2 size;    /* scene size, css px */
uniform vec2 at;      /* lens centre, css px */
uniform float R;      /* lens radius, css px */
uniform float px;     /* one device pixel, in lens radii */
uniform float zoom;
const float PAD = 1.12;
vec3 look(vec2 d, float k){
  vec2 q = (at + d * R * k) / size;
  return texture2D(scene, vec2(q.x, q.y)).rgb;
}
void main(){
  vec2 d = vec2(v.x, -v.y) * PAD;
  float r = length(d);
  float a = 1. - smoothstep(1. - px * 1.5, 1., r);
  if (a <= 0.) { gl_FragColor = vec4(0.); return; }
  float edge = smoothstep(.5, 1., r);
  float k = mix(1. / zoom, 1.04, edge * edge);
  vec3 c = look(d, k);
  /* light: from the upper left */
  vec2 n = d / max(r, .0001);
  float facing = dot(n, normalize(vec2(-.62, -.78)));
  float rim = smoothstep(.86, .985, r) * (1. - smoothstep(.985, 1., r) * .4);
  c = mix(c, vec3(1.), rim * (.22 + .62 * pow(max(facing, 0.), 2.)));
  c = mix(c, vec3(.953, .545, .125), rim * .55 * pow(max(-facing, 0.), 1.6));
  c *= 1. - .16 * smoothstep(.55, .9, r) * max(-facing, 0.);
  /* window-like highlight */
  vec2 h = d - vec2(-.36, -.56);
  float s = cos(-.62) * h.x - sin(-.62) * h.y, t = sin(-.62) * h.x + cos(-.62) * h.y;
  float glare = 1. - smoothstep(.55, 1., length(vec2(s / .40, t / .13)));
  c = mix(c, vec3(1.), glare * .5);
  c += .05 * (1. - r);
  gl_FragColor = vec4(c, 1.) * a;
}`;

const program = (gl) => {
  const p = gl.createProgram();
  [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
  });
  gl.linkProgram(p);
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
};

/* Layout position inside the stage, ignoring transforms (entrance animations) */
const boxIn = (el, stage) => {
  let x = 0;
  let y = 0;
  for (let e = el; e && e !== stage; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
};

/** Draws the whole hero picture (background, iris, headline, people) once into a
 *  texture; the lens canvas then shows that picture through glass.
 *  The stage marks its layers with data-layer="iris | line | people". */
export function useGlassLens({ home = [0.752, 0.392], radius = 0.112, zoom = 1.34 } = {}) {
  const stageRef = useRef(null);
  const lensRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const lens = lensRef.current;
    const gl = lens.getContext('webgl', { premultipliedAlpha: true, antialias: true });
    const prog = gl && program(gl);
    if (!prog) { lens.hidden = true; return undefined; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, 'p');
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]
      .forEach(([k, val]) => gl.texParameteri(gl.TEXTURE_2D, k, val));
    const u = (n) => gl.getUniformLocation(prog, n);
    const U = { size: u('size'), at: u('at'), R: u('R'), px: u('px'), zoom: u('zoom') };

    const people = stage.querySelector('[data-layer="people"]');
    const iris = stage.querySelector('[data-layer="iris"]');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const s = { x: 0, y: 0, R: 100, hx: 0, hy: 0, aim: null, ready: false, seen: true, t0: 0 };
    let raf = 0;
    let gone = false;

    const build = () => {
      if (gone || !people.naturalWidth) return;
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const max = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE));
      const q = Math.min(Math.max(2, window.devicePixelRatio * 1.25), max / Math.max(W, H));
      const cv = document.createElement('canvas');
      cv.width = Math.round(W * q);
      cv.height = Math.round(H * q);
      const c = cv.getContext('2d');
      c.scale(q, q);
      const css = getComputedStyle(stage);
      const bg = c.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, css.getPropertyValue('--bg-top').trim());
      bg.addColorStop(1, css.getPropertyValue('--bg-end').trim());
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      const i = boxIn(iris, stage);
      const disc = c.createLinearGradient(0, i.y, 0, i.y + i.h);
      disc.addColorStop(0, '#f38b20');
      disc.addColorStop(1, '#f7ae63');
      c.fillStyle = disc;
      c.beginPath();
      c.arc(i.x + i.w / 2, i.y + i.h / 2, i.w / 2, 0, Math.PI * 2);
      c.fill();
      stage.querySelectorAll('[data-layer="line"]').forEach((el) => {
        const b = boxIn(el, stage);
        const f = getComputedStyle(el);
        c.font = `${f.fontWeight} ${f.fontSize} ${f.fontFamily}`;
        if ('letterSpacing' in c) c.letterSpacing = f.letterSpacing;
        c.fillStyle = f.color;
        const m = c.measureText(el.textContent);
        c.fillText(el.textContent, b.x, b.y + (b.h - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent);
      });
      const p = boxIn(people, stage);
      c.imageSmoothingQuality = 'high';
      c.drawImage(people, p.x, p.y, p.w, p.h);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, cv);

      s.R = Math.max(50, p.w * radius);
      s.hx = p.x + p.w * home[0];
      s.hy = p.y + p.h * home[1];
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const side = s.R * 2 * 1.12;
      lens.width = lens.height = Math.round(side * dpr);
      lens.style.width = lens.style.height = `${side}px`;
      gl.viewport(0, 0, lens.width, lens.height);
      gl.uniform2f(U.size, W, H);
      gl.uniform1f(U.R, s.R);
      gl.uniform1f(U.px, 1 / (s.R * dpr));
      gl.uniform1f(U.zoom, zoom);
      if (!s.ready) { /* first appearance: glides in across the headline */
        s.ready = true;
        s.t0 = performance.now();
        [s.x, s.y] = still ? [s.hx, s.hy] : [W * 0.06, s.hy + s.R * 0.4];
        lens.classList.add('is-on');
      }
      if (still) { s.x = s.hx; s.y = s.hy; paint(); } else run();
    };

    const paint = () => {
      gl.uniform2f(U.at, s.x, s.y);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const half = s.R * 1.12;
      lens.style.transform = `translate3d(${s.x - half}px, ${s.y - half}px, 0)`;
    };
    const tick = (now) => {
      raf = 0;
      if (gone || !s.seen) return;
      const t = (now - s.t0) / 1000;
      const ease = s.aim ? 0.13 : 0.035;
      const tx = s.aim ? s.aim[0] : s.hx + Math.sin(t * 0.7) * s.R * 0.1;
      const ty = s.aim ? s.aim[1] : s.hy + Math.cos(t * 0.9) * s.R * 0.08;
      s.x += (tx - s.x) * ease;
      s.y += (ty - s.y) * ease;
      paint();
      run();
    };
    function run() { if (!raf && s.ready && !still) raf = requestAnimationFrame(tick); }

    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      s.aim = [e.clientX - r.left, e.clientY - r.top];
    };
    const onLeave = () => { s.aim = null; };
    if (fine && !still) {
      stage.addEventListener('pointermove', onMove);
      stage.addEventListener('pointerleave', onLeave);
    }
    const io = new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; if (s.seen) run(); });
    io.observe(stage);

    let wait;
    const ro = new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(build, s.ready ? 160 : 0); });
    const loaded = people.complete ? Promise.resolve() : new Promise((ok) => people.addEventListener('load', ok, { once: true }));
    Promise.all([loaded, document.fonts?.ready]).then(() => { if (!gone) ro.observe(stage); });

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      clearTimeout(wait);
      io.disconnect();
      ro.disconnect();
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return { stageRef, lensRef };
}
