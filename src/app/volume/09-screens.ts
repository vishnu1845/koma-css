import { beta, hakushiMask, sumiDark, sumiFace, waku } from '../art/people';
import { alley, cityNight, crows, duel, storm } from '../art/places';
import type { Chapter } from '../engine/level';
import { cap, panel, toImage } from './parts';

const PAPER = '#e6f2f4';
const SPOT = '#0f8ea6';
// The same content on a desktop, a tablet and a phone
const devices = (content: (i: number) => string) =>
  `<div class="desk device">${content(0)}</div><div class="tab device">${content(1)}</div><div class="phone device">${content(2)}</div>`;
const DEVICES =
  '.device{position:absolute;overflow:hidden;border:5px solid var(--ink);border-radius:16px;background:var(--paper);container-type:inline-size}.desk{left:30px;top:30px;width:540px;height:330px}.tab{left:30px;top:378px;width:330px;height:432px}.phone{right:30px;top:378px;width:192px;height:432px;border-radius:24px}';

export const screens: Chapter = {
  slug: 'screens',
  number: 9,
  title: 'One Page, Every Screen',
  kanji: '変幻',
  about: 'Responsive design',
  intro:
    'Paper has one size. A screen has all of them. Three devices show the same page here, and one rule has to work on all three.',
  paper: PAPER,
  spot: SPOT,
  levels: [
    {
      slug: 'aspect-ratio',
      title: 'Keep the shape',
      concept: 'aspect-ratio',
      story:
        'The page leaves the paper. It appears on a big screen, a tablet and a phone at once, and on every one of them the picture is pressed into a different shape.',
      task: 'Keep the picture at 16 by 9 on every screen.',
      kind: 'rule',
      html: devices(
        () =>
          `<div class="shot" data-k>${duel}</div><p class="line">She was on every screen in the city.</p><div class="rest">${crows}</div>`,
      ),
      css: `${DEVICES}.shot{position:relative;width:100%;overflow:hidden;border-bottom:4px solid var(--ink)}.device{display:flex;flex-direction:column}.shot{flex:none}.line{padding:10px 14px}.desk .line{display:none}.rest{position:relative;flex:1;border-top:4px solid var(--ink)}`,
      selector: '.shot',
      locked: ['width: 100%;'],
      start: 'height: 110px;',
      answer: 'aspect-ratio: 16 / 9;',
      also: 'aspect-ratio: 1.7778;',
      wrong: ['height: 110px;', 'aspect-ratio: 9 / 16;', 'height: 110px; aspect-ratio: 16 / 9;'],
      hints: [
        'A fixed height can’t fit three widths. Remove it.',
        'There is a property for width divided by height. It takes 16 / 9.',
      ],
      why: 'aspect-ratio works out the missing side from the one that is known. It only does so when one side is automatic, so with a fixed height and width it has nothing to do.',
      learn: {
        what: 'aspect-ratio keeps width and height in a fixed relation. It saves space for images and videos before they load.',
        code: 'iframe {\n  width: 100%;\n  aspect-ratio: 16 / 9;\n}',
        trap: 'It is a wish, not a law: if the content is taller, the box grows. min-height: 0 or overflow: hidden stops that.',
        docs: 'css.properties.aspect-ratio',
        feature: 'aspect-ratio',
      },
    },
    {
      slug: 'clamp',
      title: 'A title that breathes',
      concept: 'clamp() and container units',
      story:
        '“KOMA LIVES”, says every screen. On the phone the words break apart. On the desktop they whisper. A good title is never too small and never too big.',
      task: 'Make the title 10cqi, but never smaller than 20px and never bigger than 44px.',
      kind: 'rule',
      html: devices(
        (i) =>
          `<div class="poster">${[storm, cityNight, alley][i]}<div class="band"><h2 class="title" data-k>Koma lives</h2></div></div>`,
      ),
      css: `${DEVICES}.poster{position:relative;height:100%}.band{position:absolute;left:0;right:0;bottom:26px;padding:14px;background:var(--paper);border-block:4px solid var(--ink)}`,
      selector: '.title',
      start: 'font-size: 30px;',
      answer: 'font-size: clamp(20px, 10cqi, 44px);',
      also: 'font-size: max(20px, min(10cqi, 44px));',
      wrong: [
        'font-size: 10cqi;',
        'font-size: clamp(44px, 10cqi, 20px);',
        'font-size: min(10cqi, 44px);',
      ],
      look: { '.title': ['font-size'] },
      hints: [
        'clamp() takes three values: the smallest, the one you want, the biggest.',
        '1cqi is 1% of the width of the container. 10cqi grows with it.',
      ],
      why: 'clamp(MIN, WISH, MAX) follows the wish and stops at both ends. Here the phone stops at 20px, the desktop at 44px, and the tablet is in between. cqi measures the container, vw would measure the window.',
      learn: {
        what: 'clamp(min, ideal, max) keeps a flexible value between two limits. Together with vw or cqi it gives fluid type without breakpoints.',
        code: 'h1 {\n  font-size: clamp(1.75rem, 1rem + 3vw, 3.5rem);\n}',
        trap: 'With only vw in the middle, zooming doesn’t make the text bigger. Add a rem part: 1rem + 3vw.',
        docs: 'css.types.clamp',
        feature: 'min-max-clamp',
      },
    },
    {
      slug: 'container',
      title: 'Ask the box, not the window',
      concept: 'container queries',
      story:
        'The two panels stand in one column everywhere. The tablet and the desktop have room for two. A media query would ask the window, and there is only one window.',
      task: 'Use two columns when the container is at least 300px wide.',
      kind: 'sheet',
      html: devices(
        () => `<div class="strip">${panel('', sumiFace)}${panel('', hakushiMask)}</div>`,
      ),
      css: `${DEVICES}.strip{display:grid;gap:8px;padding:8px;height:100%}`,
      given: '.device { container-type: inline-size; }\n.strip  { display: grid; gap: 8px; }',
      start: '@media (min-width: 300px)',
      answer: '@container (min-width: 300px)',
      also: '@container (width >= 300px)',
      after: ' {\n  .strip { grid-template-columns: 1fr 1fr; }\n}',
      wrong: [
        '@media (min-width: 300px)',
        '@container (max-width: 300px)',
        '@container (min-width: 500px)',
      ],
      hints: [
        '@media measures the browser window. All three devices are in the same window.',
        'The devices are containers. Change one word.',
      ],
      why: '@container asks the nearest ancestor with a container-type. So a component fits itself into a sidebar, a card or a full page, wherever you put it. Media queries are still right for the page as a whole.',
      learn: {
        what: '@container applies rules based on the size of a parent, @media based on the window or the person’s settings.',
        code: '.sidebar { container: side / inline-size; }\n@container side (width > 400px) {\n  .card { display: flex; }\n}\n@media (prefers-color-scheme: dark) { }',
        trap: 'A container can’t style itself with its own query. The rules must be for something inside it.',
        docs: 'css.at-rules.container',
        feature: 'container-queries',
      },
    },
    {
      slug: 'object-fit',
      title: 'Don’t stretch her face',
      concept: 'object-fit',
      story:
        'On the wanted posters her face is wide, then long, then flat. The images fill their frames, but nobody will recognise her like that.',
      task: 'The images should fill their frames without being stretched. Cutting off the edges is fine.',
      kind: 'rule',
      html: `<div class="posters">${[sumiFace, sumiDark, beta, sumiFace]
        .map(
          (art, i) =>
            `<figure class="p${i}" data-k><img class="photo" alt="" src="${toImage(art, PAPER, SPOT)}"></figure>`,
        )
        .join('')}</div>${cap('Wanted: for drawing without permission.', 'left:30px;top:30px')}`,
      css: '.posters{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:240px 300px 1fr;gap:14px;height:780px}figure{border:4px solid var(--ink);overflow:hidden}.p0{grid-column:1/-1}.p3{grid-column:1/-1}.photo{display:block}',
      selector: '.photo',
      locked: ['width: 100%;', 'height: 100%;'],
      start: '',
      answer: 'object-fit: cover;',
      also: 'object-fit: cover; object-position: 50% 50%;',
      wrong: ['object-fit: contain;', 'object-fit: fill;', 'background-size: cover;'],
      look: { '.photo': ['object-fit'] },
      noDraft: true,
      hints: [
        'An <img> with a fixed width and height stretches by default. The value for that is fill.',
        'background-size has a value that fills the box and cuts the rest. object-fit has the same one.',
      ],
      why: 'cover keeps the proportions, fills the whole box and cuts what is too much. contain shows everything and leaves empty bars. object-position chooses which part stays visible.',
      learn: {
        what: 'object-fit says how an image or video fits into its box: fill, cover, contain, none or scale-down.',
        code: '.avatar {\n  width: 64px;\n  aspect-ratio: 1;\n  object-fit: cover;\n  object-position: top;\n}',
        trap: 'It needs a box to fit into. Without a width and height, or an aspect-ratio, you see no difference.',
        docs: 'css.properties.object-fit',
        feature: 'object-fit',
      },
    },
    {
      slug: 'writing-mode',
      title: 'Read it downwards',
      concept: 'writing-mode',
      story:
        'Waku writes the oldest rule of the city on the wall: “Draw a line on the blank paper.” In Japanese that line runs from top to bottom, and the columns from right to left.',
      task: 'Turn the writing: lines from top to bottom, columns from right to left.',
      kind: 'rule',
      html:
        panel('all', waku, '', '') +
        `<div class="verse" data-k lang="ja">白紙に<br>線を引け</div>` +
        cap('“Draw a line on the blank paper.”', 'right:30px;bottom:30px'),
      css: '.all{height:780px}.all .art{object-position:left}.verse{position:absolute;right:56px;top:60px;padding:26px 20px;border:4px solid var(--ink);background:var(--paper);font:400 58px/1.35 "Dela Gothic One",sans-serif;white-space:nowrap}',
      selector: '.verse',
      start: '',
      answer: 'writing-mode: vertical-rl;',
      also: 'writing-mode: vertical-rl; text-orientation: mixed;',
      wrong: ['writing-mode: vertical-lr;', 'rotate: 90deg;', 'direction: rtl;'],
      look: { '.verse': ['writing-mode'] },
      hints: [
        'The property decides which way lines run and where the next line goes.',
        'vertical, and then two letters for the way from right to left.',
      ],
      why: 'writing-mode turns the block and inline directions. This is why modern CSS says inline-size and margin-block instead of width and margin-top: those names stay right in every language.',
      learn: {
        what: 'writing-mode sets the direction of lines. Logical properties like margin-inline-start and inline-size follow it, margin-left and width don’t.',
        code: '.note {\n  padding-inline: 16px;\n  border-inline-start: 4px solid;\n}',
        trap: 'In a vertical mode, width is no longer the length of a line. Use inline-size and block-size.',
        docs: 'css.properties.writing-mode',
        feature: 'writing-mode',
      },
    },
  ],
};
