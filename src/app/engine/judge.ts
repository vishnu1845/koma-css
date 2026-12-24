import type { Level } from './level';
import type { Scene } from './scene';

// THE JUDGE
// Every page has a hidden twin with the right CSS. The player's page is compared with it:
// where the boxes are, how they look, what is on top. The text itself is never compared,
// so every correct answer passes, also one nobody thought of.

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Mark {
  el: HTMLElement;
  ok: boolean;
  // Where this element belongs
  draft: Box;
  now: Box;
}
export interface Verdict {
  marks: Mark[];
  done: number;
  total: number;
  win: boolean;
}

const TOLERANCE = 2.5;

function measure(page: HTMLElement, el: Element): Box {
  const p = page.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const k = p.width / 600 || 1;
  return { x: (r.left - p.left) / k, y: (r.top - p.top) / k, w: r.width / k, h: r.height / k };
}

const near = (a: Box, b: Box): boolean =>
  (['x', 'y', 'w', 'h'] as const).every((side) => Math.abs(a[side] - b[side]) <= TOLERANCE);

// "rotate(12deg)" and "rotate(12.4deg)" are the same to a reader
export function sameValue(a: string, b: string): boolean {
  if (a === b) return true;
  const number = /-?\d*\.?\d+(?:e-?\d+)?/g;
  if (a.replace(number, '#') !== b.replace(number, '#')) return false;
  const left = a.match(number) ?? [];
  const right = b.match(number) ?? [];
  return left.every((value, i) => {
    const gap = Math.abs(Number(value) - Number(right[i]));
    return gap <= Math.max(0.03, Math.abs(Number(right[i])) * 0.03);
  });
}

function compare(scene: Scene, twin: Scene): Mark[] {
  const { level, page } = scene;
  const mine = [...page.querySelectorAll<HTMLElement>('[data-k]')];
  const theirs = [...twin.page.querySelectorAll<HTMLElement>('[data-k]')];
  return mine.map((el, i) => {
    const other = theirs[i];
    const now = measure(page, el);
    const draft = measure(twin.page, other);
    let ok = near(now, draft);
    for (const [selector, props] of Object.entries(level.look ?? {})) {
      const a = el.matches(selector) ? el : el.querySelector(selector);
      const b = other.matches(selector) ? other : other.querySelector(selector);
      if (!a || !b) continue;
      const left = getComputedStyle(a);
      const right = getComputedStyle(b);
      ok &&= props.every((p) => sameValue(left.getPropertyValue(p), right.getPropertyValue(p)));
    }
    return { el, ok, draft, now };
  });
}

function onTop(scene: Scene): boolean {
  const p = scene.page.getBoundingClientRect();
  return (scene.level.front ?? []).every(([selector, fx, fy]) => {
    const el = scene.page.querySelector(selector);
    if (!el) return false;
    const r = el.getBoundingClientRect();
    const hit = scene.root.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy);
    // Nothing to hit when the page is scrolled out of the window
    return !!hit && (el === hit || el.contains(hit)) && p.width > 0;
  });
}

function judgeSelector(scene: Scene): Mark[] {
  const wanted = new Set(scene.page.querySelectorAll(scene.level.answer));
  const hits = new Set(scene.hits);
  const marks: Mark[] = [];
  for (const el of scene.page.querySelectorAll<HTMLElement>('*')) {
    const hit = hits.has(el);
    const want = wanted.has(el);
    if (hit) el.dataset['hit'] = want ? 'good' : 'bad';
    else delete el.dataset['hit'];
    if (!hit && !want) continue;
    const box = measure(scene.page, el);
    marks.push({ el, ok: hit && want, draft: box, now: box });
  }
  return marks;
}

const verdict = (marks: Mark[], extra = true): Verdict => {
  const done = marks.filter((m) => m.ok).length;
  return {
    marks,
    done,
    total: marks.length,
    win: extra && marks.length > 0 && done === marks.length,
  };
};

export function judge(scene: Scene, twins: Scene[]): Verdict {
  if (scene.level.kind === 'select') return verdict(judgeSelector(scene));
  const front = onTop(scene);
  const all = twins.map((twin) => verdict(compare(scene, twin), front));
  return all.find((v) => v.win) ?? all[0];
}

export const answersOf = (level: Level): string[] =>
  level.also ? [level.answer, level.also] : [level.answer];
