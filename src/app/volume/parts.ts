import { DEFS } from '../art/draw';

// SMALL PIECES THE PAGES ARE BUILT FROM
export const panel = (name: string, art: string, inside = '', attrs = 'data-k'): string =>
  `<div class="panel ${name}" ${attrs}>${art}${inside}</div>`;
export const say = (text: string, style: string, name = '', attrs = ''): string =>
  `<div class="bubble ${name}" style="${style}" ${attrs}>${text}</div>`;
export const cap = (text: string, style: string, name = ''): string =>
  `<div class="cap ${name}" style="${style}">${text}</div>`;
export const sfx = (text: string, style: string, name = '', attrs = ''): string =>
  `<div class="sfx ${name}" style="${style}" lang="ja" ${attrs}>${text}</div>`;
// A figure without a panel around it
export const cutout = (w: number, h: number, body: string): string =>
  `<svg class="cut" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${body}</svg>`;

// The same art as a real <img>, for pages about images
export function toImage(art: string, paper: string, spot: string): string {
  const [, , , w, h] = art.match(/viewBox="(\S+) (\S+) (\S+) (\S+)"/) ?? [];
  const defs = DEFS.replace(/^.*?<defs>/, '<defs>').replace('</svg>', '');
  const svg = art
    .replace(
      '<svg class="art"',
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"`,
    )
    .replace(/preserveAspectRatio="[^"]*"/, 'preserveAspectRatio="none"')
    .replace('aria-hidden="true">', `>${defs}`)
    .replaceAll('var(--ink)', '#15131f')
    .replaceAll('var(--paper)', paper)
    .replaceAll('var(--spot)', spot)
    .replaceAll('id="t', 'id="t')
    .replaceAll('fill="var(--ink)"', 'fill="#15131f"');
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
