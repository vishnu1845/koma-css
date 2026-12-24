import { beta, hakushi, slash, sumiDark, sumiEyes, sumiFace, sumiRoof, waku } from '../art/people';
import { alley, cityNight, crowd, duel, gate, impact, storm } from '../art/places';
import type { Chapter } from '../engine/level';
import { panel, say, sfx } from './parts';

const TAILWIND = 'https://tailwindcss.com/docs/';

export const hand: Chapter = {
  slug: 'hand',
  number: 11,
  title: 'The Quick Hand',
  kanji: '速筆',
  about: 'Tailwind CSS',
  intro:
    'A fast artist doesn’t mix a new colour for every line. She has a set of tools and grabs the right one without looking. Tailwind is such a set: small classes that each do one thing.',
  paper: '#e3f4f9',
  spot: '#0a9cc4',
  levels: [
    {
      slug: 'utilities',
      title: 'Two words',
      concept: 'utility classes',
      story:
        'Hakushi’s army is in the city. There is no time for stylesheets. A girl called Tone draws right on the wall: one word, one stroke.',
      task: 'Put the panels in a row with flex, and give them a gap of 12px. One step of the scale is 4px.',
      kind: 'classes',
      library: 'tailwind',
      html: `<div data-edit="row" class="row">${panel('', sumiFace)}${panel('', alley)}${panel('', storm, sfx('ドッ', 'left:12px;top:22px;font-size:60px'))}</div>`,
      css: '.row .panel{flex:1;height:780px}',
      given: '.row .panel { flex: 1; height: 780px; }',
      start: '',
      answer: 'flex gap-3',
      also: 'grid grid-cols-3 gap-3',
      wrong: ['flex', 'flex gap-12', 'display-flex gap-3'],
      hints: [
        'The class for display: flex is only one word.',
        'gap-1 is 4px. How many steps are 12px?',
      ],
      why: 'Every class is one declaration: flex is display: flex, gap-3 is gap: 0.75rem. Spacing runs in steps of 4px, so everything on the page lines up without you measuring it.',
      learn: {
        what: 'Tailwind gives you small classes that each set one thing. Numbers are steps of 0.25rem: p-4 is 1rem, gap-3 is 0.75rem.',
        code: '<div class="flex items-center gap-3 p-4">\n  …\n</div>',
        trap: 'Tailwind finds classes by reading your files as text. A name you build in code, like "gap-" + n, is never found.',
        docs: `${TAILWIND}styling-with-utility-classes`,
      },
    },
    {
      slug: 'spacing',
      title: 'Room for a letter',
      concept: 'padding, borders and the scale',
      story:
        'A letter from the first artist of Koma. Tone holds it against the wall. “It needs a frame and some air. Two words.”',
      task: 'Give the letter 24px of padding and a 4px border.',
      kind: 'classes',
      library: 'tailwind',
      html: panel(
        'all',
        cityNight,
        `<div data-edit="letter" class="letter" data-k>When everything is white, don’t be afraid.<br><br>White is not the end of the page.<br><br>It is where the next one starts.</div>`,
      ),
      css: '.all{height:780px}.letter{position:absolute;left:70px;top:210px;width:390px;background:var(--paper);font-size:25px;line-height:1.35;border-color:var(--ink)}',
      start: '',
      answer: 'p-6 border-4',
      also: 'px-6 py-6 border-[4px]',
      wrong: ['p-24 border-4', 'p-6 border', 'm-6 border-4'],
      look: { '.letter': ['padding-top', 'padding-left', 'border-top-width', 'border-top-style'] },
      hints: [
        'Padding is p- and a step. 24px divided by 4px…',
        'border alone is 1px. Border widths are written in pixels: border-2, border-4.',
      ],
      why: 'p-6 is six steps, 24px. Border widths are the exception: border-4 is really 4px. For a value that isn’t on the scale, square brackets take anything: p-[23px].',
      learn: {
        what: 'p, px, py, pt… set padding, m does the same for margin. Square brackets take any value.',
        code: '<p class="px-6 py-4 border-2 mt-[13px]">…</p>',
        trap: 'Two classes for the same property don’t follow the order in your HTML. The order in the generated stylesheet decides.',
        docs: `${TAILWIND}padding`,
      },
    },
    {
      slug: 'grid',
      title: 'The page in three words',
      concept: 'grid utilities',
      story:
        'Waku watches Tone and says nothing for a long time. “I needed forty years for that page,” he says at last. “You needed three words.”',
      task: 'Make a grid with three equal columns and a gap of 12px.',
      kind: 'classes',
      library: 'tailwind',
      html: `<div data-edit="koma" class="koma">${panel('col-span-3', duel)}${panel('', crowd(4))}${panel('col-span-2', slash, sfx('シュッ', 'left:18px;top:14px'))}${panel('col-span-2', waku, say('Hm.', 'left:24px;top:26px;--tail:55%'))}${panel('', beta)}</div>`,
      css: '.koma{height:780px;grid-template-rows:290px 1fr 1fr}',
      given:
        '<div class="…">\n  <div class="col-span-3">…</div>\n  <div>…</div>\n  <div class="col-span-2">…</div>\n  <div class="col-span-2">…</div>\n  <div>…</div>\n</div>',
      start: '',
      answer: 'grid grid-cols-3 gap-3',
      also: 'grid grid-cols-[repeat(3,1fr)] gap-[12px]',
      wrong: ['grid gap-3', 'flex grid-cols-3 gap-3', 'grid grid-cols-2 gap-3'],
      hints: [
        'First the display, then the columns, then the gap.',
        'grid-cols- takes the number of columns.',
      ],
      why: 'grid-cols-3 is repeat(3, minmax(0, 1fr)), so the columns stay equal even with long content. The children already say how far they reach with col-span.',
      learn: {
        what: 'grid-cols-N makes N equal columns. col-span-N and row-span-N stretch a child.',
        code: '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">\n  <article class="md:col-span-2">…</article>\n</div>',
        trap: 'Without grid, grid-cols-3 does nothing. The columns are there, but nobody uses them.',
        docs: `${TAILWIND}grid-template-columns`,
      },
    },
    {
      slug: 'theme',
      title: 'A colour with a name',
      concept: '@theme and design tokens',
      story:
        '“bg-sumi,” says Tone, and nothing happens. Tailwind knows sky and rose and slate. It has never heard of Sumi. Not yet.',
      task: 'The page uses bg-sumi. Add the colour sumi to the theme, with the value #0a9cc4.',
      kind: 'theme',
      library: 'tailwind',
      html:
        `<div class="bg-sumi wall" data-k>${panel('a', sumiRoof, '', '')}</div>` +
        `<div class="bg-sumi strip" data-k>${sfx('墨', 'right:30px;top:4px;font-size:120px')}<p class="words">She has a name.<br>Now she has a colour.</p></div>` +
        panel('b', sumiEyes, '', ''),
      css: '.page{display:grid;grid-template-rows:1fr 130px 170px;gap:14px}.wall{position:relative;padding:44px;border:4px solid var(--ink)}.a{height:100%}.strip{position:relative;border:4px solid var(--ink);overflow:hidden}.words{padding:26px 28px;font-size:25px}',
      given: '<div class="bg-sumi">…</div>',
      start: '@theme {\n  \n}',
      answer: '@theme {\n  --color-sumi: #0a9cc4;\n}',
      also: '@theme { --color-sumi: rgb(10 156 196); }',
      wrong: [
        '@theme {\n  --sumi: #0a9cc4;\n}',
        '@theme {\n  color-sumi: #0a9cc4;\n}',
        ':root {\n  --color-sumi: #0a9cc4;\n}',
      ],
      look: { '.bg-sumi': ['background-color'] },
      noDraft: true,
      hints: [
        'Since version 4 the theme lives in CSS, as custom properties.',
        'The start of the name decides what it is for. Colours start with --color-',
      ],
      why: '--color-sumi in @theme makes bg-sumi, text-sumi, border-sumi and all the others at once. Since version 4 the design tokens are CSS, so you don’t need a config file in JavaScript.',
      learn: {
        what: '@theme defines design tokens as custom properties. --color-*, --font-*, --spacing and --breakpoint-* create the matching classes.',
        code: '@import "tailwindcss";\n@theme {\n  --color-brand: oklch(60% .2 280);\n  --font-display: "Dela Gothic One";\n}',
        trap: 'In :root it is only a variable. Only @theme also creates classes from it.',
        docs: `${TAILWIND}theme`,
      },
    },
    {
      slug: 'variants',
      title: 'Every second one',
      concept: 'variants',
      story:
        'Four tall panels, four steps up the last tower. They all start at the same height. Tone grins. “Say who, then say what. With a colon in between.”',
      task: 'All panels share the same classes. Move every even panel down by 40px.',
      kind: 'classes',
      library: 'tailwind',
      html: `<div class="row">${[gate, sumiDark, impact, hakushi].map((art) => `<div data-edit="panel tall" class="panel tall" data-k>${art}</div>`).join('')}</div>`,
      css: '.row{display:flex;gap:12px}.tall{flex:1;height:740px}',
      start: '',
      answer: 'even:translate-y-10',
      also: 'nth-[2n]:translate-y-[40px]',
      wrong: ['translate-y-10', 'odd:translate-y-10', 'even:translate-y-40'],
      hints: [
        'A variant goes in front of the class, with a colon: hover:underline.',
        'The variant is even. 40px are 10 steps of translate-y.',
      ],
      why: 'A variant says when a class counts: hover:, focus:, dark:, md:, even:, group-hover:. You can stack them: dark:md:hover:bg-sky-600.',
      learn: {
        what: 'Variants add a condition in front of a class: a state, a screen size, dark mode, a position among siblings.',
        code: '<a class="text-sky-700 hover:underline dark:text-sky-300 md:text-lg">',
        trap: 'md: means “from this size up”, not “only on tablets”. Write the phone version without a prefix first.',
        docs: `${TAILWIND}hover-focus-and-other-states`,
      },
    },
  ],
};
