import { beta, hakushiMask, sumiBack, sumiEyes, sumiFace, waku } from '../art/people';
import { cityDay, crowd, duel, gate } from '../art/places';
import { frame, skyline } from '../art/draw';
import type { Chapter } from '../engine/level';
import { cap, panel, sfx } from './parts';

const BOOTSTRAP = 'https://getbootstrap.com/docs/5.3/';
const sunrise = frame(
  540,
  780,
  `<rect width="540" height="780" fill="var(--spot)"/><circle cx="270" cy="330" r="190" fill="var(--paper)"/>${skyline(540, 700, 90, 300, 91, 'var(--paper)', 'var(--ink)', 0.3).replace('fill="var(--paper)"/>', 'fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/>')}<path d="M0 640L540 600V780H0Z" fill="var(--ink)"/><g transform="translate(270 640) scale(1.35)">${sumiBack('var(--spot)')}</g>`,
);

export const guild: Chapter = {
  slug: 'guild',
  number: 12,
  title: 'The Old Guild',
  kanji: '結束',
  about: 'Bootstrap',
  intro:
    'Before the quick hand there was the guild. Its blueprints built half the city, and most of those houses still stand. You will work in one sooner than you think.',
  paper: '#efe9f8',
  spot: '#7449b5',
  levels: [
    {
      slug: 'columns',
      title: 'Twelve parts',
      concept: 'rows and columns',
      story:
        'The guild divides every row into twelve. Not ten, not a hundred. Twelve can be cut in halves, thirds and quarters. Old carpenters know why.',
      task: 'The small panel has col-4. Give the big one the rest of the row.',
      kind: 'classes',
      library: 'bootstrap',
      html: `<div class="row g-0">${`<div data-edit="panel big" class="panel big" data-k>${duel}</div>`}<div class="panel col-4" data-k>${sumiFace}</div></div><div class="row g-0"><div class="panel col-4" data-k>${waku}</div>${`<div data-edit="panel big" class="panel big" data-k>${gate}</div>`}</div>`,
      css: '.row{height:390px}',
      given:
        '<div class="row g-0">\n  <div class="panel …">…</div>\n  <div class="panel col-4">…</div>\n</div>',
      start: '',
      answer: 'col-8',
      also: 'col',
      wrong: ['col-4', 'col-6', 'col-12'],
      hints: ['All columns of a row add up to twelve.', '12 - 4 = ?'],
      why: 'col-8 takes 8 of 12 parts. A plain col, without a number, takes whatever is left, so it works too. In real pages you add a breakpoint: col-12 col-md-8 is full width on phones.',
      learn: {
        what: 'A row has 12 parts. col-N takes N of them, col shares what is left. col-md-N only counts from the md breakpoint up.',
        code: '<div class="row">\n  <main class="col-12 col-md-8">…</main>\n  <aside class="col-12 col-md-4">…</aside>\n</div>',
        trap: 'Columns only work as direct children of a .row.',
        docs: `${BOOTSTRAP}layout/columns/`,
      },
    },
    {
      slug: 'row-cols',
      title: 'Let the row decide',
      concept: 'row-cols and gutters',
      story:
        'Six families come home on the same day. The guild master doesn’t measure six houses. He tells the street how many fit side by side.',
      task: 'The row should show 3 columns, with gutters of size 2 in both directions.',
      kind: 'classes',
      library: 'bootstrap',
      html: `<div class="frame"><div data-edit="row" class="row">${[3, 6, 9, 12, 15, 18].map((s) => `<div class="cell">${panel('', crowd(s))}</div>`).join('')}</div></div>${panel('low', cityDay, cap('Welcome back.', 'left:0;top:0'), '')}`,
      css: '.frame{height:470px;overflow:hidden}.cell .panel{height:220px}.low{position:absolute;left:30px;right:30px;bottom:30px;height:290px}',
      given: '<div class="row …">\n  <div class="cell">…</div>  × 6\n</div>',
      start: '',
      answer: 'row-cols-3 g-2',
      also: 'row-cols-3 gx-2 gy-2',
      wrong: ['row-cols-3', 'row-cols-2 g-2', 'g-2'],
      hints: [
        'The class on the row counts columns: row-cols- and a number.',
        'Gutters are g- and a size from 0 to 5.',
      ],
      why: 'row-cols-3 on the parent gives every child a third, so the children need no class at all. g-2 sets both gutters, gx- only the horizontal ones, gy- the vertical ones.',
      learn: {
        what: 'row-cols-N sets the number of columns on the row. g-, gx- and gy- set the gutters.',
        code: '<div class="row row-cols-1 row-cols-md-3 g-4">\n  <div class="col">…</div>\n</div>',
        trap: 'Rows have negative margins. Without a .container around them, the page can scroll sideways.',
        docs: `${BOOTSTRAP}layout/grid/#row-columns`,
      },
    },
    {
      slug: 'flex-utilities',
      title: 'The last stand',
      concept: 'flex utilities',
      story:
        'The allies take their places in front of the tower. Everyone stands on the ground, with as much room between them as the street allows.',
      task: 'Make it a flex row: free space between the panels, all of them standing at the bottom.',
      kind: 'classes',
      library: 'bootstrap',
      html: `<div data-edit="street" class="street">${panel('a', waku)}${panel('b', sumiFace)}${panel('c', beta)}</div>`,
      css: '.street{height:780px;border-bottom:10px solid var(--ink)}.a{width:150px;height:340px}.b{width:190px;height:700px}.c{width:150px;height:500px}',
      start: '',
      answer: 'd-flex justify-content-between align-items-end',
      also: 'd-inline-flex w-100 align-items-end justify-content-between',
      wrong: [
        'd-flex align-items-end',
        'd-flex justify-content-between',
        'justify-content-between align-items-end',
      ],
      hints: [
        'Bootstrap writes display classes with a d in front.',
        'The other two are named like the CSS properties: justify-content- and align-items-.',
      ],
      why: 'The names follow CSS closely: d-flex, justify-content-between, align-items-end. You learned the ideas in chapter 4. A framework only gives them shorter handles.',
      learn: {
        what: 'Bootstrap has utilities too: d-flex, justify-content-*, align-items-*, m-3, p-2, text-center, w-100.',
        code: '<nav class="d-flex justify-content-between align-items-center p-3">',
        trap: 'Bootstrap’s utilities use !important. A rule in your own stylesheet doesn’t beat them.',
        docs: `${BOOTSTRAP}utilities/flex/`,
      },
    },
    {
      slug: 'position-utilities',
      title: 'The mark on the corner',
      concept: 'position utilities',
      story:
        'Hakushi has one weak spot: the crack in the mask. Sumi puts a mark exactly on the corner of the panel, so nobody has to look for it.',
      task: 'Put the mark on the top right corner of the panel, with its centre exactly on the corner.',
      kind: 'classes',
      library: 'bootstrap',
      html:
        `<div class="target position-relative"><div class="panel big">${hakushiMask}</div><span data-edit="mark" class="mark" data-k>!</span></div>` +
        panel('low', sumiEyes, sfx('今', 'left:26px;top:22px;font-size:110px', 'spot'), ''),
      css: '.target{width:460px;margin:46px 0 20px}.big{height:460px}.low{height:240px}.mark{z-index:5;width:92px;height:92px;border:6px solid var(--ink);border-radius:50%;background:var(--spot);color:var(--paper);font:400 54px/78px "Dela Gothic One",sans-serif;text-align:center}',
      given:
        '<div class="target position-relative">\n  <div class="panel">…</div>\n  <span class="mark …">!</span>\n</div>',
      start: 'position-absolute',
      answer: 'position-absolute top-0 start-100 translate-middle',
      also: 'translate-middle start-100 top-0 position-absolute',
      wrong: [
        'position-absolute top-0 end-0',
        'position-absolute top-0 start-100',
        'position-absolute top-0 end-0 translate-middle',
      ],
      hints: [
        'top-0 is the upper edge. start-100 is 100% from the left, the right edge.',
        'Now its corner is on the corner. translate-middle moves it back by half of its own size.',
      ],
      why: 'top-0 and start-100 put the mark’s corner on the panel’s corner, translate-middle shifts it by -50% of its own size. Bootstrap uses exactly these classes for the little red number on a bell icon.',
      learn: {
        what: 'position-*, top-0/50/100, start-0/50/100 and translate-middle place badges and overlays without your own CSS.',
        code: '<button class="btn position-relative">Inbox\n  <span class="badge position-absolute top-0 start-100 translate-middle">9</span>\n</button>',
        trap: 'start and end follow the reading direction. In Arabic or Hebrew, start is on the right.',
        docs: `${BOOTSTRAP}utilities/position/`,
      },
    },
    {
      slug: 'variables',
      title: 'The first line',
      concept: 'component variables',
      story:
        'The mask breaks. Behind it there is no monster, only a page nobody had drawn on. Sumi puts her pen down and gives it to you. One button is left.',
      task: 'Change the button’s background through Bootstrap’s own variable. Make it #15131f, ink.',
      kind: 'rule',
      library: 'bootstrap',
      html:
        panel('all', sunrise, cap('White is not the end of the page.', 'left:0;top:0'), '') +
        `<button class="btn btn-primary btn-lg" data-k>Draw the next page</button>`,
      css: '.all{height:780px}.btn{position:absolute;z-index:4;left:50%;bottom:70px;translate:-50% 0;--bs-btn-font-family:"Dela Gothic One",sans-serif;--bs-btn-font-size:22px;--bs-btn-padding-x:28px;--bs-btn-padding-y:14px;--bs-btn-border-radius:0;--bs-btn-border-width:4px;--bs-btn-border-color:#fff;white-space:nowrap;transition:none}',
      given:
        '.btn {\n  background-color: var(--bs-btn-bg);\n}\n\n<button class="btn btn-primary">…</button>',
      selector: '.btn-primary',
      start: '',
      answer: '--bs-btn-bg: #15131f;',
      also: '--bs-btn-bg: rgb(21 19 31);',
      wrong: ['--btn-bg: #15131f;', '--bs-bg: #15131f;', 'color: #15131f;'],
      look: { '.btn': ['background-color'] },
      noDraft: true,
      hints: [
        'Every Bootstrap component reads its colours from custom properties. Look at the CSS on this page.',
        'You did this in chapter 3: name, colon, value.',
      ],
      why: 'Since version 5.2, components read custom properties like --bs-btn-bg. You change the variable, and hover, focus and all the rest keep working. The cascade, custom properties, one selector: you knew it all already.',
      learn: {
        what: 'Bootstrap components are built on custom properties: --bs-btn-*, --bs-card-*, --bs-modal-*. Set them on the component or on a parent.',
        code: '.btn-ink {\n  --bs-btn-bg: #15131f;\n  --bs-btn-color: #fff;\n  --bs-btn-hover-bg: #2b2740;\n}',
        trap: 'The variables of a component are set on the component itself. Setting --bs-btn-bg on :root does nothing.',
        docs: `${BOOTSTRAP}customize/css-variables/`,
      },
    },
  ],
};
