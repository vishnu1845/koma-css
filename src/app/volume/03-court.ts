import { beta, hakushi, hakushiMask, sumiDark, sumiEyes, sumiFace, waku } from '../art/people';
import { alley, cityDay, crows, duel, gate, storm, train } from '../art/places';
import type { Chapter } from '../engine/level';
import { cap, panel, say, sfx } from './parts';

export const court: Chapter = {
  slug: 'court',
  number: 3,
  title: 'The Court of Rules',
  kanji: '掟',
  about: 'The cascade',
  intro:
    'Two rules want the same element. Who wins? CSS is a court with a fixed order: layers, then specificity, then who spoke last. Learn the order and you never need !important again.',
  paper: '#eaf0f8',
  spot: '#2f62d9',
  levels: [
    {
      slug: 'specificity',
      title: 'The stronger voice',
      concept: 'specificity',
      story:
        'Hakushi has a law: every speech bubble is black on black. Sumi shouts, and nobody can read a word. Her rule comes later in the file. It still loses.',
      task: 'Write a stronger selector for Sumi’s bubble. Leave Hakushi’s own bubble black.',
      kind: 'sheet',
      html:
        panel('big', sumiFace, '', '') +
        panel('low', hakushi, '', '') +
        `<div class="scene">${say('Give them back their faces!', 'right:44px;top:88px', 'sumi', 'data-k')}${say('They never had any.', 'left:52px;bottom:236px', 'hakushi', 'data-k')}</div>`,
      css: '.big{height:440px;margin-bottom:16px}.low{height:324px}.page .scene .bubble{background:#15131f;color:#15131f}.page .scene .bubble::after{background:#15131f}.sumi::after{background:#fff!important}',
      given:
        '.page .scene .bubble {\n  background: black;\n  color: black;\n}\n\n<div class="bubble sumi">…</div>',
      start: '.bubble',
      answer: '.page .scene .bubble.sumi',
      also: '.page .scene .sumi',
      after: ' {\n  background: white;\n  color: black;\n}',
      wrong: ['.bubble', '.sumi', '.scene .sumi', '.bubble.sumi', '.page .scene .bubble'],
      look: { '.bubble': ['background-color'] },
      hints: [
        'Count the classes. His selector has three: 0,3,0. Yours has one: 0,1,0.',
        'You need at least three classes, and one of them must be sumi. On a tie, the later rule wins.',
      ],
      why: 'Specificity counts ids, then classes, then tags. His rule has 0,3,0. With 0,4,0 you win; with 0,3,0 it’s a tie, and the later rule wins. Order only matters after specificity.',
      learn: {
        what: 'Specificity is three numbers: ids, then classes, attributes and pseudo-classes, then tags. The first bigger number wins. Only on a tie does the order in the file decide.',
        code: '#nav a        /* 1,0,1 */\n.nav .link    /* 0,2,0 */\n:where(.nav) a /* 0,0,1 */',
        trap: 'Eleven classes never beat one id. The columns don’t carry over like normal numbers.',
        docs: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity',
      },
    },
    {
      slug: 'inherit',
      title: 'What children keep',
      concept: 'inheritance',
      story:
        'The shop signs of Koma are buttons. Every other text on the page kept its brush lettering, but the signs look like they came from another world.',
      task: 'Buttons don’t take the font and colour of the page by themselves. Tell them to inherit both.',
      kind: 'rule',
      html:
        panel('street', alley, '', '') +
        `<div class="signs"><button class="sign" data-k>Noodles, open late</button><button class="sign" data-k>Ink &amp; paper</button><button class="sign" data-k>Umbrellas repaired</button></div>` +
        cap('Every sign was painted by the same hand.', 'left:30px;top:30px'),
      css: '.street{height:780px}.page{font-size:25px}.signs{position:absolute;right:52px;top:120px;display:grid;gap:150px;width:300px}.sign{padding:20px;border:4px solid var(--ink);background:var(--paper);box-shadow:9px 9px 0 var(--spot)}.sign:nth-child(2){margin-left:-90px;margin-right:90px}',
      given:
        '.page {\n  font: 600 25px "Klee One";\n  color: #15131f;\n}\n\n<button class="sign">Noodles</button>',
      selector: '.sign',
      start: '',
      answer: 'font: inherit;\ncolor: inherit;',
      also: 'font-family: inherit; font-size: inherit; font-weight: inherit; line-height: inherit; color: inherit;',
      wrong: ['font: inherit;', 'color: inherit;', 'font: initial; color: initial;'],
      look: { '.sign': ['font-family', 'font-size', 'font-weight', 'color'] },
      hints: [
        'The browser’s own stylesheet sets a font on buttons, so they never look at their parent.',
        'Every property accepts the keyword inherit. You need it on font and on color.',
      ],
      why: 'Text properties like font and color pass from parent to child. But a value set directly on the element, even by the browser’s stylesheet, beats an inherited one. inherit asks for the parent’s value again.',
      learn: {
        what: 'Text styles flow down to children; box styles like border and padding don’t. inherit, initial, unset and revert let you choose for any property.',
        code: 'button, input, textarea, select {\n  font: inherit;\n  color: inherit;\n}',
        trap: 'An inherited value has no specificity at all. Even * { color: red } beats it.',
        docs: 'css.types.global_keywords.inherit',
      },
    },
    {
      slug: 'custom-property',
      title: 'One flame, a hundred lanterns',
      concept: 'custom properties',
      story:
        'Waku lights a lantern. “The whole city takes its colour from one flame. Don’t repaint every window. Change the flame.”',
      task: 'Everything on this page uses var(--flame). Change it, once, to #2f62d9.',
      kind: 'rule',
      html:
        panel('a', gate, '<i class="flag" data-k></i>', '') +
        panel('b', sumiEyes, '<i class="flag" data-k></i>', '') +
        panel('c', beta, '<i class="flag" data-k></i>', '') +
        panel('d', duel, '<i class="flag" data-k></i>', ''),
      css: '.page{--spot:var(--flame);display:grid;grid-template-columns:1fr 1fr;grid-template-rows:300px 160px 1fr;gap:14px}.a,.b{grid-column:1/-1}.flag{position:absolute;z-index:3;left:18px;top:-6px;width:34px;height:74px;background:var(--flame);border:4px solid var(--ink);clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%)}',
      given: '.flag, .scarf, .moon, .iris {\n  color: var(--flame);\n}',
      selector: '.page',
      start: '--flame: #8d8a9c;',
      answer: '--flame: #2f62d9;',
      also: '--flame: rgb(47 98 217);',
      wrong: ['flame: #2f62d9;', '--Flame: #2f62d9;', 'color: #2f62d9;'],
      look: { '.flag': ['background-color'] },
      noDraft: true,
      hints: [
        'A custom property starts with two dashes, and capital letters matter.',
        'Keep the line. Only change the value after the colon.',
      ],
      why: 'A custom property is a real CSS property: it cascades, it inherits, and it can change at any moment. Set it on a parent and every var() below it follows. That is how themes and dark mode work.',
      learn: {
        what: 'Custom properties store a value under a name that starts with --. var(--name, fallback) reads it. They inherit, so a parent can restyle everything inside it.',
        code: ':root { --brand: #2f62d9; }\n[data-theme="dark"] { --brand: #8db0ff; }\n.button { background: var(--brand); }',
        trap: 'A wrong value doesn’t fall back to an earlier rule. The property becomes unset while the page is running.',
        docs: 'css.properties.custom-property',
        feature: 'custom-properties',
      },
    },
    {
      slug: 'layers',
      title: 'The order of the court',
      concept: '@layer',
      story:
        'In the great hall two books lie on top of each other: the Reset and the Art. Whoever is named last has the final word. Hakushi has switched the names.',
      task: 'The reset wins over the art. Change the order of the layers so that art wins.',
      kind: 'sheet',
      html:
        panel('a', storm, cap('The hall of rules.', 'left:0;top:0')) +
        panel('b', waku, say('Order beats strength.', 'right:20px;top:26px')) +
        panel('c', hakushiMask),
      css: '.page{display:grid;grid-template-columns:3fr 2fr;grid-template-rows:360px 1fr;gap:16px}.a{grid-column:1/-1}',
      start: '@layer art, reset;',
      answer: '@layer reset, art;',
      also: '@layer reset; @layer art;',
      after:
        '\n\n@layer art {\n  .panel { border: 10px double #15131f; background: #2f62d9; }\n}\n@layer reset {\n  .page .panel { border: 0; padding: 0; background: none; }\n}',
      wrong: ['@layer art, reset;', '@layer art;', '@layer reset art;'],
      look: { '.panel': ['border-top-width', 'border-top-style', 'background-color'] },
      hints: [
        'The first line sets the order of the layers. Later layers win.',
        'Name the layer that should win last.',
      ],
      why: 'Layers are compared before specificity. A single class in a later layer beats .page .panel in an earlier one. The first time a layer is named fixes its place.',
      learn: {
        what: '@layer groups rules and gives the groups an order. A later layer beats an earlier one, whatever the specificity.',
        code: '@layer reset, base, components, utilities;\n\n@layer components {\n  .card { padding: 24px; }\n}',
        trap: 'Rules without a layer beat all layers. With !important the order is turned around: the earliest layer wins.',
        docs: 'css.at-rules.layer',
        feature: 'cascade-layers',
      },
    },
    {
      slug: 'scope',
      title: 'Where a memory ends',
      concept: '@scope',
      story:
        'Sumi remembers the day before the blank. In a manga, memories are printed in another tone. But in the middle of the memory there is a window to now, and now has to stay sharp.',
      task: 'The memory is styled, but so is the window inside it. Limit the scope: from .memory down to .now.',
      kind: 'sheet',
      html: `<div class="memory">${panel('a', cityDay)}${panel('b', crows)}<div class="now">${panel('c', sumiDark, sfx('ドク', 'left:14px;bottom:16px'))}</div>${panel('d', train)}</div>`,
      css: '.memory{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:230px 340px 178px;gap:16px}.a{grid-column:1/-1}.d{grid-column:1/-1}.b{height:100%}.now .panel{height:100%}',
      given:
        '<div class="memory">\n  <div class="panel">…</div>\n  <div class="now">\n    <div class="panel">…</div>\n  </div>\n</div>',
      start: '@scope (.memory)',
      answer: '@scope (.memory) to (.now)',
      also: '@scope (.memory) to (:scope .now)',
      after: ' {\n  .panel { filter: sepia(1) opacity(.55); }\n}',
      wrong: ['@scope (.memory)', '@scope (.now)', '@scope (.now) to (.memory)'],
      look: { '.panel': ['filter'] },
      hints: ['@scope takes a start. It can also take an end.', 'Write: @scope (start) to (end)'],
      why: 'A scope has a root and, after “to”, a limit. Elements from the limit downward are left out. People call it donut scope: the ring gets the style, the hole doesn’t.',
      learn: {
        what: '@scope limits rules to one part of the page, with an optional lower end. Inside it, short selectors are safe.',
        code: '@scope (.card) to (.slot) {\n  img { border-radius: 8px; }\n  :scope { padding: 16px; }\n}',
        trap: 'The limit itself is outside. Use “to (.now > *)” when the limit element should still be styled.',
        docs: 'css.at-rules.scope',
        feature: 'scope',
      },
    },
  ],
};
