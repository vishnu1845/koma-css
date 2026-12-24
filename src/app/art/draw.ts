// DRAWING HELPERS
// Everything on a page is drawn with code: SVG paths plus a few generated textures.
// The same seed always gives the same lines, so a page never changes between visits.

export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (value: number): string => value.toFixed(1);

// Focus lines: thin wedges that point at the centre
export function focusLines(
  cx: number,
  cy: number,
  inner: number,
  outer: number,
  count: number,
  seed: number,
  squash = 0.7,
): string {
  const rnd = seeded(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const angle = ((i + rnd() * 0.9) / count) * Math.PI * 2;
    const half = (0.12 + rnd() * 0.5) / count;
    const start = inner * (0.86 + rnd() * 0.55);
    const point = (a: number, r: number, k: number) =>
      `${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r * k)}`;
    d += `M${point(angle, start, squash)}L${point(angle - half * 3, outer, 1)} ${point(angle + half * 3, outer, 1)}Z`;
  }
  return `<path d="${d}" fill="var(--ink)"/>`;
}

// Speed lines: long tapered strokes that all run the same way
export function speedLines(
  w: number,
  h: number,
  count: number,
  seed: number,
  color = 'var(--ink)',
): string {
  const rnd = seeded(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const y = rnd() * h;
    const x = rnd() * w * 0.9 - w * 0.2;
    const len = w * (0.25 + rnd() * 0.8);
    const t = 0.4 + rnd() * rnd() * 4;
    d += `M${n(x)} ${n(y)}L${n(x + len)} ${n(y - t / 2)}V${n(y + t / 2)}Z`;
  }
  return `<path d="${d}" fill="${color}"/>`;
}

export function rain(w: number, h: number, count: number, seed: number, color: string): string {
  const rnd = seeded(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = rnd() * (w + 80);
    const y = rnd() * h - 40;
    const len = 24 + rnd() * 70;
    d += `M${n(x)} ${n(y)}l${n(-len * 0.2)} ${n(len)}`;
  }
  return `<path class="rain" d="${d}" fill="none" stroke="${color}" stroke-width="1.3"/>`;
}

// Ink splatter: drops that get smaller the further they fly
export function splatter(
  cx: number,
  cy: number,
  spread: number,
  count: number,
  seed: number,
  color = 'var(--ink)',
  from = 0,
  to = Math.PI * 2,
): string {
  const rnd = seeded(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const a = from + rnd() * (to - from);
    const far = rnd();
    const r = (1 - far) * 6 * rnd() + 0.8;
    const x = cx + Math.cos(a) * spread * (0.2 + far);
    const y = cy + Math.sin(a) * spread * (0.2 + far);
    out += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r * (1 + rnd()))}" ry="${n(r)}" transform="rotate(${n((a * 180) / Math.PI)} ${n(x)} ${n(y)})"/>`;
  }
  return `<g fill="${color}">${out}</g>`;
}

// A row of city blocks with lit windows and rooftop details
export function skyline(
  w: number,
  base: number,
  low: number,
  high: number,
  seed: number,
  fill: string,
  lit: string,
  windows = 0.35,
): string {
  const rnd = seeded(seed);
  let blocks = '';
  let lights = '';
  let x = -10;
  while (x < w + 10) {
    const bw = 26 + rnd() * 54;
    const bh = low + rnd() * (high - low);
    const y = base - bh;
    blocks += `M${n(x)} ${n(base)}V${n(y)}h${n(bw)}V${n(base)}Z`;
    const roof = rnd();
    if (roof < 0.3) blocks += `M${n(x + bw * 0.45)} ${n(y)}v${n(-18 - rnd() * 34)}h2.4V${n(y)}Z`;
    else if (roof < 0.55) blocks += `M${n(x + 6)} ${n(y)}v-9h${n(bw * 0.4)}v9Z`;
    else if (roof < 0.68)
      blocks += `M${n(x + bw * 0.3)} ${n(y)}v-7l-3 -12h${n(bw * 0.34)}l-3 12v7Z`;
    for (let wy = y + 9; wy < base - 10; wy += 11)
      for (let wx = x + 6; wx < x + bw - 8; wx += 9)
        if (rnd() < windows) lights += `M${n(wx)} ${n(wy)}h4.500v5.500h-4.500Z`;
    x += bw + (rnd() < 0.25 ? 4 : -1);
  }
  return `<path d="${blocks}" fill="${fill}"/>${lights ? `<path d="${lights}" fill="${lit}"/>` : ''}`;
}

export const frame = (w: number, h: number, body: string, position = 'xMidYMid'): string =>
  `<svg class="art" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${position} slice" aria-hidden="true">${body}</svg>`;

// SHARED DEFS (screentones and the rough edge of a brush), placed once per page
const dots = (id: string, size: number, r: number) =>
  `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="var(--ink)"/></pattern>`;
export const DEFS = `<svg class="defs" width="0" height="0" aria-hidden="true"><defs>${dots('t1', 5, 0.8)}${dots('t2', 5, 1.4)}${dots('t3', 5, 2.1)}<pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0V5" stroke="var(--ink)" stroke-width="1.5"/></pattern><linearGradient id="fadeUp" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="mUp" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#fadeUp)"/></mask><filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs></svg>`;
