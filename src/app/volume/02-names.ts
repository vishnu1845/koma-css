import { beta, hakushiMask, sumiDark, sumiFace, sumiRoof, waku } from '../art/people';
import { alley, cityNight, crowd, crows, gate, impact, nib, storm } from '../art/places';
import { focusLines, frame } from '../art/draw';
import type { Chapter } from '../engine/level';
import { cap, panel } from './parts';

const p = (name: string, art: string, attrs = '', inside = '') => panel(name, art, inside, attrs);
const mask = `<i class="mask"><svg viewBox="0 0 60 80" width="60" height="80" aria-hidden="true"><path d="M30 2C52 2 58 18 57 36 56 56 44 72 30 78 16 72 4 56 3 36 2 18 8 2 30 2Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/><path d="M14 32q6-4 12 0M34 32q6-4 12 0M36 3l-6 16 7 8" fill="none" stroke="var(--ink)" stroke-width="2.500"/></svg></i>`;
const film = (i: number) =>
  frame(
    160,
    180,
    `<rect width="160" height="180" fill="var(--paper)"/>${focusLines(80, 90, 16 + i * 5, 190, 34, 60 + i, 1)}<circle cx="80" cy="90" r="${8 + i * 3.5}" fill="${i % 3 === 0 ? 'var(--ink)' : 'var(--spot)'}"/>`,
  );
const wall = '.wall{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;height:780px}';

export const names: Chapter = {
  slug: 'names',
  number: 2,
  title: 'True Names',
  kanji: '名前',
  about: 'Selectors',
  intro:
    'To save someone you must call them by the right name. A selector is a name: too wide and you wake the enemy, too narrow and you leave people behind.',
  paper: '#fbf0e6',
  spot: '#e8622c',
  levels: [
    {
      slug: 'class',
      title: 'Call her',
      concept: 'type and class selectors',
      story:
        'Hakushi puts a mask over every window of the tower. Somewhere between them is Sumi, in more than one window at once. That is how fast she moves.',
      task: 'Write a selector that matches every panel with the class sumi, and nothing else.',
      kind: 'select',
      html: `<div class="wall">${p('sumi', sumiFace)}${p('', hakushiMask)}${p('', hakushiMask)}${p('', hakushiMask)}${p('sumi', sumiRoof)}${p('', hakushiMask)}${p('', hakushiMask)}${p('', hakushiMask)}${p('sumi', sumiDark)}</div>`,
      css: wall,
      given:
        '<div class="panel sumi">…</div>\n<div class="panel">…</div>\n<div class="panel">…</div>',
      start: '',
      answer: '.sumi',
      also: '.panel.sumi',
      wrong: ['sumi', '#sumi', '.panel', 'div'],
      hints: [
        'A name alone, like div, matches an HTML tag. A class needs one character in front of it.',
        'The character is a dot.',
      ],
      why: 'A plain word matches a tag name, a dot matches a class, a hash matches an id. Written together without a space, .panel.sumi means one element that has both classes.',
      learn: {
        what: 'div matches tags, .sumi matches classes, #door matches an id. Without a space between them, all parts must fit the same element.',
        code: '.panel.sumi { }  /* one element, both classes */\n.panel .sumi { } /* .sumi inside .panel */',
        trap: 'The space matters. .panel.sumi and .panel .sumi are two different selectors.',
        docs: 'css.selectors.class',
      },
    },
    {
      slug: 'child',
      title: 'A memory inside a page',
      concept: 'child and descendant combinators',
      story:
        'The panels on this page are real. The two panels inside the memory are not: they already happened. Wake a memory and it will never let you leave.',
      task: 'Match the panels that are direct children of the page. Leave the ones inside .memory alone.',
      kind: 'select',
      html:
        p('top', cityNight) +
        `<div class="memory">${p('', gate)}${p('', crows)}</div>` +
        p('low', sumiDark) +
        p('low', alley),
      css: '.page{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:240px 220px 1fr;gap:14px}.top{grid-column:1/-1}.memory{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:16px;border:3px dashed var(--ink);border-radius:30px}',
      given:
        '<div class="page">\n  <div class="panel">…</div>\n  <div class="memory">\n    <div class="panel">…</div>\n    <div class="panel">…</div>\n  </div>\n  <div class="panel">…</div>\n  <div class="panel">…</div>\n</div>',
      start: '',
      answer: '.page > .panel',
      also: '.panel:not(.memory .panel)',
      wrong: ['.panel', '.page .panel', '.memory > .panel'],
      hints: [
        'A space means “anywhere inside”, at any depth.',
        'There is a sign that means “directly inside”. It looks like an arrow.',
      ],
      why: 'The space in .page .panel looks at every depth, so it finds the memory too. The > combinator goes exactly one level down.',
      learn: {
        what: 'A space selects descendants at any depth. > selects direct children. + selects the next sibling, ~ all following siblings.',
        code: '.menu > li { }     /* only the first level */\nh2 + p { }         /* the p right after an h2 */',
        trap: 'The browser reads selectors from right to left. .page .panel finds every .panel first, then checks its ancestors.',
        docs: 'css.selectors.child',
      },
    },
    {
      slug: 'nth-child',
      title: 'Every third frame',
      concept: ':nth-child()',
      story:
        'Hakushi hides in motion. In this film strip every third frame is his. Your eye doesn’t see it. A formula does.',
      task: 'Match every third frame: the 3rd, 6th, 9th and 12th.',
      kind: 'select',
      html: `<div class="film">${Array.from({ length: 12 }, (_, i) => p('frame', film(i + 1), '', `<b>${i + 1}</b>`)).join('')}</div>`,
      css: '.film{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;height:780px}.frame b{position:absolute;right:0;bottom:0;min-width:26px;background:var(--ink);color:var(--paper);text-align:center;font:700 14px/24px "Zen Kaku Gothic New",sans-serif}',
      given: '<div class="film">\n  <div class="panel frame">…</div>  × 12\n</div>',
      start: '.frame',
      answer: '.frame:nth-child(3n)',
      also: '.film > :nth-child(3n)',
      wrong: ['.frame', '.frame:nth-child(3)', '.frame:nth-child(3n + 1)', '.frame:nth-child(odd)'],
      hints: [
        ':nth-child() takes a formula. n counts 0, 1, 2, 3 and so on.',
        '3 × n gives 3, 6, 9, 12.',
      ],
      why: 'n runs through 0, 1, 2, 3… so 3n gives 3, 6, 9 and 12. With 3n + 1 you start at the first one. odd and even are short names for 2n + 1 and 2n.',
      learn: {
        what: ':nth-child(an + b) picks elements by their position among their siblings.',
        code: 'tr:nth-child(even) { }\nli:nth-child(-n + 3) { }       /* the first three */\n:nth-child(2 of .open) { }     /* the 2nd open one */',
        trap: 'It counts all siblings, not only the ones with your class. For that, use :nth-child(2 of .frame).',
        docs: 'css.selectors.nth-child',
        feature: 'nth-child',
      },
    },
    {
      slug: 'not',
      title: 'Who is still here?',
      concept: 'attribute selectors and :not()',
      story:
        'An old man with a straw hat waits at the gate. “I am Waku. I cut the frames of this city. Count the people he has not erased yet.”',
      task: 'Match every panel that does not have the attribute data-erased.',
      kind: 'select',
      html: `<div class="wall">${p('', waku)}${p('', crowd(2), 'data-erased')}${p('', gate)}${p('', crowd(5), 'data-erased')}${p('', beta)}${p('', nib)}${p('', sumiFace)}${p('', crowd(9), 'data-erased')}${p('', crowd(12), 'data-erased')}</div>`,
      css: `${wall}[data-erased] .art{opacity:.42}`,
      given:
        '<div class="panel">…</div>\n<div class="panel" data-erased>…</div>\n<div class="panel">…</div>',
      start: '.panel',
      answer: '.panel:not([data-erased])',
      also: '.wall > :not([data-erased])',
      wrong: ['.panel', '[data-erased]', '.panel[data-erased]', ':not([data-erased])'],
      hints: [
        'Square brackets match an attribute: [data-erased].',
        ':not( ) turns a selector around. Put the attribute selector inside it.',
      ],
      why: '[data-erased] matches elements that have the attribute, whatever its value. :not() keeps the rest. Starting with .panel keeps you from also matching everything that isn’t a panel.',
      learn: {
        what: '[attr] matches an attribute, [attr="x"] an exact value, ^= $= *= the start, the end or any part of it. :not() excludes what is inside it.',
        code: 'a[href^="https"] { }\ninput:not([type="checkbox"]) { }',
        trap: ':not() counts in specificity: it is as strong as the strongest selector inside it.',
        docs: 'css.selectors.not',
        feature: 'not',
      },
    },
    {
      slug: 'has',
      title: 'The masks among us',
      concept: ':has()',
      story:
        '“Some panels look safe,” says Waku. “Look at what is inside them.” Three of these rooms hide a mask. For twenty years CSS could not ask this question.',
      task: 'Match every panel that contains an element with the class mask.',
      kind: 'select',
      html: `<div class="rooms">${p('r1', cityNight, '', mask)}${p('r2', storm)}${p('r3', alley)}${p('r4', crowd(7), '', mask)}${p('r5', impact)}${p('r6', gate, '', mask + cap('Got you.', 'left:0;bottom:0'))}</div>`,
      css: '.rooms{display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:250px 250px 252px;gap:14px}.r1{grid-column:span 2}.r3{grid-row:span 2}.r6{grid-column:span 2}.r5{grid-area:3/1}.r3{grid-area:2/3/span 1}.r6{grid-area:3/2/auto/span 2}.r4{grid-column:1/span 2}.mask{position:absolute;right:26px;top:24px;transform:rotate(9deg)}.r4 .mask{right:52%;top:112px;transform:scale(.8)}.r6 .mask{right:44%;top:96px}',
      given: '<div class="panel">\n  <i class="mask"></i>\n</div>\n<div class="panel">…</div>',
      start: '',
      answer: '.panel:has(.mask)',
      also: '.rooms > :has(> .mask)',
      wrong: ['.panel .mask', '.mask', '.panel:not(:has(.mask))'],
      hints: [
        '.panel .mask matches the mask. You need the panel around it.',
        ':has( ) asks an element: do you contain this?',
      ],
      why: ':has() matches an element by what it contains or what follows it. Before it arrived in all browsers in December 2023, this needed JavaScript.',
      learn: {
        what: ':has() is true when the selector inside it finds something, looking from this element. People call it the parent selector.',
        code: 'form:has(:invalid) button { opacity: .5; }\nh2:has(+ p) { margin-bottom: 4px; }',
        trap: ':has() can’t be nested in another :has(), and it can’t look inside pseudo-elements.',
        docs: 'css.selectors.has',
        feature: 'has',
      },
    },
  ],
};
