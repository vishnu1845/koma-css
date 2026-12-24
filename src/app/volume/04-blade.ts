import { beta, hakushiMask, sumiBack, sumiDark, sumiEyes, sumiFace, waku } from '../art/people';
import { alley, cityNight, impact, nib, train } from '../art/places';
import { frame, speedLines } from '../art/draw';
import type { Chapter } from '../engine/level';
import { cap, panel, say, sfx } from './parts';

const step = (n: number, x: number, scale: number) =>
  frame(
    180,
    780,
    `<rect width="180" height="780" fill="var(--paper)"/>${speedLines(180, 780, 26, 80 + n)}<path d="M0 700H180V780H0Z" fill="var(--ink)"/><g transform="translate(${x} 706) scale(${scale})">${sumiBack('var(--spot)')}</g>`,
  );

export const blade: Chapter = {
  slug: 'blade',
  number: 4,
  title: 'The Straight Blade',
  kanji: '一閃',
  about: 'Flexbox',
  intro:
    'Flexbox lays things out in one line and shares the space between them. One direction, one cut. It is the tool you will use every single day.',
  paper: '#e9f3ec',
  spot: '#16906a',
  levels: [
    {
      slug: 'flex',
      title: 'Three cuts',
      concept: 'display: flex',
      story:
        'Waku trains her at the river. “Three tall panels, side by side. That is how manga shows three breaths.” But the panels lie on top of each other and fall off the page.',
      task: 'Put the three panels next to each other in one row.',
      kind: 'rule',
      html: `<div class="row">${panel('a', step(1, 90, 0.5), sfx('スッ', 'left:16px;top:26px;font-size:54px'))}${panel('b', step(2, 96, 0.72))}${panel('c', step(3, 104, 1))}</div>`,
      css: '.panel{width:172px;height:780px}',
      given:
        '<div class="row">\n  <div class="panel">…</div>\n  <div class="panel">…</div>\n  <div class="panel">…</div>\n</div>',
      selector: '.row',
      locked: ['gap: 12px;'],
      start: '',
      answer: 'display: flex;',
      also: 'display: grid; grid-auto-flow: column; justify-content: start;',
      wrong: ['display: block;', 'float: left;', 'flex-direction: row;'],
      hints: [
        'Divs stack by default. The parent decides how its children are laid out.',
        'It’s a value of display, and it’s the name of this chapter’s tool.',
      ],
      why: 'display: flex turns the children into flex items on one line. gap was already there, but it does nothing in a normal block. The layout always starts at the parent.',
      learn: {
        what: 'display: flex lays out the direct children along one axis. The parent is the container, the children are the items.',
        code: '.toolbar {\n  display: flex;\n  gap: 12px;\n}',
        trap: 'Only direct children become flex items. One extra wrapper div and nothing seems to work.',
        docs: 'css.properties.display.flex',
        feature: 'flexbox',
      },
    },
    {
      slug: 'direction',
      title: 'Right to left',
      concept: 'flex-direction',
      story:
        '“You read it wrong,” says Waku. A Japanese page runs from right to left. In this order she lands before she jumps.',
      task: 'Turn the row around, so the first panel is on the right.',
      kind: 'rule',
      html: `<div class="row">${panel('a', step(5, 92, 0.6), cap('1', 'right:0;top:0'))}${panel('b', sumiFace, cap('2', 'right:0;top:0'))}${panel('c', impact, cap('3', 'right:0;top:0') + sfx('ダン', 'left:10px;bottom:40px;font-size:62px'))}</div>`,
      css: '.panel{width:172px;height:780px}.a{width:210px}.b{width:134px}',
      selector: '.row',
      locked: ['display: flex;', 'gap: 12px;'],
      start: '',
      answer: 'flex-direction: row-reverse;',
      also: 'direction: rtl;',
      wrong: [
        'flex-direction: column-reverse;',
        'justify-content: flex-end;',
        'flex-wrap: wrap-reverse;',
      ],
      hints: [
        'The main axis has a direction. The default is row.',
        'There are four values: row, column, and each of them with -reverse.',
      ],
      why: 'row-reverse flips the main axis, so the first item starts on the right. Only the picture changes: the Tab key and screen readers still follow the HTML order.',
      learn: {
        what: 'flex-direction sets the main axis: row, row-reverse, column or column-reverse. Everything else in flexbox follows this axis.',
        code: '.chat {\n  display: flex;\n  flex-direction: column;\n}',
        trap: 'Reversing changes what people see, not the order for the keyboard and screen readers. Don’t use it to fix a wrong HTML order.',
        docs: 'css.properties.flex-direction',
        feature: 'flexbox',
      },
    },
    {
      slug: 'justify',
      title: 'Silence between panels',
      concept: 'justify-content',
      story:
        'A wide gutter slows time down. Sumi waits for the enemy to move. Nobody moves. The page needs more silence between its panels.',
      task: 'The first panel touches the top, the last one the bottom, and the free space goes between them.',
      kind: 'rule',
      html: `<div class="stack">${panel('a', cityNight, cap('No wind.', 'left:0;bottom:0'))}${panel('b', hakushiMask)}${panel('c', sumiEyes, cap('No sound.', 'right:0;top:0'))}</div>`,
      css: '.stack{height:780px}.a{height:200px}.b{height:260px}.c{height:190px}.panel{flex:none}',
      selector: '.stack',
      locked: ['display: flex;', 'flex-direction: column;', 'height: 780px;'],
      start: '',
      answer: 'justify-content: space-between;',
      also: 'gap: 65px;',
      wrong: [
        'justify-content: space-around;',
        'align-items: space-between;',
        'justify-content: center;',
      ],
      hints: [
        'justify-content works along the main axis. In a column, that is top to bottom.',
        'You want space only between the items, none at the ends.',
      ],
      why: 'justify-content shares out the free space on the main axis. Because this is a column, it works vertically. space-between leaves nothing at the ends; space-around and space-evenly do.',
      learn: {
        what: 'justify-content places the items along the main axis and decides where the free space goes.',
        code: '.navbar {\n  display: flex;\n  justify-content: space-between;\n}',
        trap: 'No free space, no effect. If an item grows (flex: 1), it eats all the space first.',
        docs: 'css.properties.justify-content',
        feature: 'flexbox',
      },
    },
    {
      slug: 'align',
      title: 'Feet on the ground',
      concept: 'align-items',
      story:
        'Three towers, three guards. They should stand on the ground and wait for Sumi. At the moment they hang from the sky.',
      task: 'Let all three panels stand on the bottom edge.',
      kind: 'rule',
      html: `<div class="row">${panel('a', waku, say('Late.', 'left:14px;top:14px;--tail:50%'))}${panel('b', beta)}${panel('c', alley, sfx('ザァ', 'left:12px;top:30px;font-size:56px'))}</div>`,
      css: '.panel{width:172px}.a{height:330px}.b{height:520px}.c{height:780px}',
      selector: '.row',
      locked: ['display: flex;', 'gap: 12px;', 'height: 780px;'],
      start: '',
      answer: 'align-items: flex-end;',
      also: 'align-items: end;',
      wrong: ['justify-content: flex-end;', 'align-items: center;', 'align-content: flex-end;'],
      hints: [
        'The main axis runs left to right here. You want to move things across it.',
        'justify is for the main axis, align is for the other one.',
      ],
      why: 'align-items works on the cross axis, at a right angle to the main one. In a row that means up and down. Its default, stretch, makes items without a height equally tall.',
      learn: {
        what: 'align-items places the items on the cross axis. align-self does the same for one item.',
        code: '.media {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}',
        trap: 'align-content is something else: it moves whole lines, so it does nothing in a container that doesn’t wrap.',
        docs: 'css.properties.align-items',
        feature: 'flexbox',
      },
    },
    {
      slug: 'grow',
      title: 'The bigger half',
      concept: 'flex-grow, shrink and basis',
      story:
        'Beta, the boy who fills everything with solid black, steps out of the dark. “You draw with lines. I draw with the night.” This is his page, so he takes more of it.',
      task: 'In every row, make the panel with the class main twice as wide as its neighbour.',
      kind: 'rule',
      html: `<div class="row">${panel('main', beta, say('Night is faster.', 'right:20px;top:26px'))}${panel('', nib)}</div><div class="row">${panel('', sumiFace)}${panel('main', train, sfx('ゴォォ', 'left:26px;bottom:14px'))}</div><div class="row">${panel('main', cityNight)}${panel('', sumiDark)}</div>`,
      css: '.row{display:flex;gap:12px;height:252px;margin-bottom:12px}.row .panel{flex:1}',
      given: '.row { display: flex; gap: 12px; }\n.panel { flex: 1; }',
      selector: '.row .main',
      start: '',
      answer: 'flex: 2;',
      also: 'flex-grow: 2;',
      wrong: ['width: 66%;', 'flex-basis: 200%;', 'flex: 1;'],
      hints: [
        'Every panel has flex: 1, one share of the space.',
        'Give the main panel two shares.',
      ],
      why: 'flex: 2 means “grow with two shares, start from zero”. With one neighbour at flex: 1, the row is split into three shares and the main panel gets two of them.',
      learn: {
        what: 'flex: 2 is short for flex-grow: 2, flex-shrink: 1, flex-basis: 0. The free space is shared out by these numbers.',
        code: '.content { flex: 1; }\n.sidebar { flex: 0 0 280px; }',
        trap: 'A flex item never gets smaller than its longest word or image. min-width: 0 takes that limit away.',
        docs: 'css.properties.flex',
        feature: 'flexbox',
      },
    },
  ],
};
