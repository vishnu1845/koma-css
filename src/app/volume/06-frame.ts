import { beta, hakushiCloak, hakushiMask, sumiBack, sumiEyes, waku } from '../art/people';
import { alley, cityNight, duel, gate, impact, storm } from '../art/places';
import { focusLines, frame } from '../art/draw';
import type { Chapter } from '../engine/level';
import { cutout, panel, say, sfx } from './parts';

const burst = frame(
  540,
  420,
  `<rect width="540" height="420" fill="var(--paper)"/>${focusLines(270, 260, 130, 520, 100, 5, 1)}`,
);
const hero = (scale: number) =>
  cutout(
    420,
    460,
    `<g transform="translate(250 452) scale(${scale})">${sumiBack('var(--spot)')}</g>`,
  );

export const breakFrame: Chapter = {
  slug: 'frame',
  number: 6,
  title: 'Break the Frame',
  kanji: '突破',
  about: 'Positioning and stacking',
  intro:
    'In the best moment of a manga the hero steps over the border of the panel. Position, overflow and z-index are how you let her out, without losing her.',
  paper: '#f0ebf8',
  spot: '#7a45c4',
  levels: [
    {
      slug: 'containing-block',
      title: 'The sign that flew away',
      concept: 'position and the containing block',
      story:
        'Sumi pins her sign to the second panel: 斬, cut. It is absolute, it knows exactly where to go. But it measures from the corner of the page, not from the panel.',
      task: 'The sign should measure from .tower. You can only change .tower.',
      kind: 'rule',
      html:
        panel('sky', cityNight, '', '') +
        `<div class="panel tower" data-k>${alley}<div class="sign" data-k lang="ja">斬</div></div>`,
      css: '.sky{height:300px;margin-bottom:16px}.tower{position:static;height:464px}.tower .art{position:relative;height:456px}.sign{position:absolute;z-index:3;top:24px;right:24px;width:150px;height:190px;border:5px solid var(--ink);background:var(--spot);color:var(--paper);font:400 112px/176px "Dela Gothic One",sans-serif;text-align:center}',
      given:
        '.sign {\n  position: absolute;\n  top: 24px;\n  right: 24px;\n}\n\n<div class="panel tower">\n  <div class="sign">斬</div>\n</div>',
      selector: '.tower',
      start: '',
      answer: 'position: relative;',
      also: 'transform: translate(0);',
      wrong: ['position: static;', 'overflow: hidden;', 'z-index: 1;'],
      hints: [
        'An absolute element looks up through its parents for one that is positioned. If none is, it takes the page.',
        'Make .tower positioned, without moving it.',
      ],
      why: 'position: absolute measures from the nearest positioned ancestor, its containing block. position: relative makes .tower that ancestor and leaves it in place. A transform or a filter does the same, sometimes when you don’t want it.',
      learn: {
        what: 'relative moves an element from its normal place. absolute takes it out of the flow and measures from the nearest positioned ancestor. fixed measures from the window. sticky is relative until it reaches an edge.',
        code: '.card  { position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; }',
        trap: 'A transform, filter or container on any ancestor also becomes the containing block, even for position: fixed.',
        docs: 'css.properties.position',
      },
    },
    {
      slug: 'overflow',
      title: 'Out of the box',
      concept: 'overflow',
      story:
        'She jumps. The panel cuts her at the border: no head, no blade, no scarf. Panels were made to hold a story. This one holds her back.',
      task: 'Let Sumi show outside her panel.',
      kind: 'rule',
      html:
        panel('top', storm, '', '') +
        `<div class="panel stage" data-k>${burst}<div class="hero">${hero(1.62)}</div></div>` +
        panel('low', sumiEyes, '', ''),
      css: '.top{height:270px;margin-bottom:20px}.stage{height:300px;margin-bottom:20px}.low{height:170px}.hero{position:absolute;left:40px;bottom:-6px;z-index:5;width:420px;height:460px}',
      selector: '.stage',
      start: '',
      answer: 'overflow: visible;',
      also: 'overflow: initial;',
      wrong: ['overflow: auto;', 'z-index: 99;', 'overflow: clip;'],
      look: { '.stage': ['overflow-x', 'overflow-y'] },
      hints: [
        'Something on this panel cuts off everything beyond the border.',
        'The default of this property lets content show.',
      ],
      why: 'overflow: visible is the default and lets content spill out. hidden cuts it, auto adds scrollbars when they are needed. No z-index can bring back something that overflow has cut.',
      learn: {
        what: 'overflow decides what happens to content that is bigger than its box: visible, hidden, clip, scroll or auto.',
        code: '.table-wrap { overflow-x: auto; }',
        trap: 'overflow: hidden on any ancestor also breaks position: sticky, because that ancestor becomes the scroll box. Use overflow: clip.',
        docs: 'css.properties.overflow',
      },
    },
    {
      slug: 'stacking',
      title: 'z-index: 9999',
      concept: 'stacking contexts',
      story:
        'Hakushi’s coat covers everything. Sumi’s blade has z-index 9999, the highest number in Koma. The coat has 2. The blade is still behind it.',
      task: 'Bring the blade in front of the coat. You can only change .sumi, her group.',
      kind: 'rule',
      html:
        panel('bg', cityNight, '', '') +
        `<div class="coat">${cutout(420, 640, `<g transform="translate(210 640) scale(1.85)">${hakushiCloak()}</g>`)}</div><div class="sumi"><div class="blade" data-k>${cutout(430, 430, `<g transform="translate(30 400) rotate(48)"><path d="M-7 120H7V-330H-7Z" fill="var(--ink)" stroke="var(--paper)" stroke-width="3"/><path d="M-20-330H20L30-386C26-446 10-500 0-548-10-500-26-446-30-386Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/><path d="M4-330H20L30-386C26-446 10-500 0-548 8-470 16-400 4-330Z" fill="var(--spot)"/><path d="M0-548V-420" stroke="var(--ink)" stroke-width="4"/><circle cx="0" cy="-412" r="7" fill="var(--ink)"/></g>`)}</div></div>` +
        sfx('ゴゴゴ', 'left:44px;top:60px', 'spot'),
      css: '.bg{height:780px}.coat{position:absolute;z-index:2;left:150px;top:176px;width:420px;height:634px;overflow:hidden}.sumi{left:60px;top:300px;width:430px;height:430px}.blade{position:relative;z-index:9999;width:430px;height:430px}.cut{pointer-events:none}.sfx{z-index:1}',
      given:
        '.coat  { position: absolute; z-index: 2; }\n.blade { position: relative; z-index: 9999; }\n\n<div class="coat"></div>\n<div class="sumi">\n  <div class="blade"></div>\n</div>',
      selector: '.sumi',
      locked: ['position: absolute;'],
      start: 'z-index: 1;',
      answer: 'z-index: 3;',
      also: 'z-index: auto;',
      wrong: ['z-index: 1;', 'z-index: 0;', 'opacity: .99; z-index: 1;'],
      front: [['.blade', 0.5, 0.5]],
      noDraft: true,
      hints: [
        'The 9999 only counts inside .sumi. Outside, the whole group has the number 1.',
        'Compare the group with the coat: 1 against 2.',
      ],
      why: 'A positioned element with a z-index number makes a stacking context, a closed world. Inside, the blade is 9999. Outside, the whole group is 1 and loses to 2. Raise the group, or remove its z-index so the blade can compete by itself.',
      learn: {
        what: 'A stacking context is a closed group of layers. z-index only compares elements inside the same group.',
        code: '.modal-root { position: relative; z-index: 10; }\n.card { isolation: isolate; } /* its own world */',
        trap: 'opacity below 1, transform, filter and will-change make a stacking context too, without any z-index.',
        docs: 'css.properties.z-index',
      },
    },
    {
      slug: 'anchor',
      title: 'Words that follow',
      concept: 'anchor positioning',
      story:
        'A speech bubble belongs to a mouth. When the speaker moves, the bubble must follow. Letterers did this by hand for a hundred years. Since December 2026 all major browsers can.',
      task: 'The bubble is tied to --sumi. Put it above her, on the right.',
      kind: 'rule',
      html:
        panel('bg', gate, '', '') +
        `<div class="who">${cutout(230, 330, `<g transform="translate(130 326) scale(1.08)">${sumiBack('var(--paper)')}</g>`)}</div><div class="bubble talk" data-k>I found you.</div>` +
        panel('low', hakushiMask, say('You found nothing.', 'left:24px;top:26px;--tail:60%'), ''),
      css: '.bg{height:500px;margin-bottom:16px}.low{height:264px}.who{position:absolute;left:150px;top:196px;width:210px;height:330px;anchor-name:--sumi}.talk{font-size:20px}',
      given: '.who {\n  anchor-name: --sumi;\n}',
      selector: '.talk',
      locked: ['position: absolute;', 'position-anchor: --sumi;'],
      start: '',
      answer: 'position-area: top right;',
      also: 'bottom: anchor(top); left: anchor(right);',
      wrong: ['position-area: top left;', 'top: 0; right: 0;', 'position-area: top;'],
      hints: [
        'Imagine nine squares, with Sumi in the middle one. position-area picks a square.',
        'Name the row first, then the column.',
      ],
      why: 'anchor-name gives an element a name, position-anchor ties another one to it. position-area picks one of the nine squares around the anchor. If she moves, the bubble moves, without a line of JavaScript.',
      learn: {
        what: 'Anchor positioning places an absolute element next to another element. position-try-fallbacks lets it flip when there is no room.',
        code: '.button { anchor-name: --b; }\n.tooltip {\n  position: absolute;\n  position-anchor: --b;\n  position-area: top;\n  position-try-fallbacks: flip-block;\n}',
        trap: 'The anchor must be laid out before the element that uses it, so it can’t be inside another positioned box that comes later.',
        docs: 'css.properties.position-area',
        feature: 'anchor-positioning',
      },
    },
    {
      slug: 'center',
      title: 'The seal',
      concept: 'inset and centering',
      story:
        'Sumi stamps her name in the middle of the page. An artist signs only when the page is hers. The stamp slides to the corner.',
      task: 'Put the seal exactly in the centre of the page.',
      kind: 'rule',
      html:
        panel('a', duel, '', '') +
        panel('b', beta, '', '') +
        panel('c', waku, '', '') +
        panel('d', impact, '', '') +
        `<div class="seal" data-k lang="ja"><span>墨</span></div>`,
      css: '.page{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:260px 1fr 220px;gap:12px}.a,.d{grid-column:1/-1}.seal{z-index:6;display:grid;place-items:center;border:9px solid var(--spot);outline:9px solid var(--paper);background:var(--paper);color:var(--spot);font:400 148px/1 "Dela Gothic One",sans-serif}',
      selector: '.seal',
      locked: ['position: absolute;', 'width: 230px;', 'height: 230px;'],
      start: 'inset: 0;',
      answer: 'inset: 0;\nmargin: auto;',
      also: 'top: 50%; left: 50%; translate: -50% -50%;',
      wrong: ['inset: 0;', 'top: 50%; left: 50%;', 'margin: auto;'],
      hints: [
        'inset: 0 ties the seal to all four sides. Its size is fixed, so there is space left over.',
        'What shares left-over space equally on both sides? You use it to center a block.',
      ],
      why: 'inset: 0 is short for top, right, bottom and left: 0. With a fixed size there is space left, and margin: auto shares it equally in both directions.',
      learn: {
        what: 'inset is the short form of top, right, bottom and left. With a fixed size and margin: auto, the box lands in the centre.',
        code: 'dialog {\n  position: fixed;\n  inset: 0;\n  margin: auto;\n}',
        trap: 'Without a size, inset: 0 stretches the box over the whole parent instead of centering it.',
        docs: 'css.properties.inset',
      },
    },
  ],
};
