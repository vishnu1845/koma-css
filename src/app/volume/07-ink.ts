import { hakushiMask, slash, sumiDark, sumiEyes, sumiFace, sumiRoof } from '../art/people';
import { cityDay, crows, duel, gate, skylineBand, train } from '../art/places';
import type { Chapter } from '../engine/level';
import { cap, panel, say, sfx } from './parts';

export const ink: Chapter = {
  slug: 'ink',
  number: 7,
  title: 'Ink and Tone',
  kanji: '墨と調',
  about: 'Colour, gradients and shapes',
  intro:
    'Lines tell you what a thing is. Tone tells you how it feels. Manga artists cut grey out of sheets of dots; you have gradients, blend modes and clip-path.',
  paper: '#fbf4dc',
  spot: '#eeb102',
  levels: [
    {
      slug: 'color-mix',
      title: 'Forty percent night',
      concept: 'color-mix()',
      story:
        'Colour comes back to Koma. First yellow: lamps, scarves, the moon. Beta holds up his brush. “Too loud. Let me put some night in it.”',
      task: 'Mix var(--spot) with 40% black, in the oklab colour space, as the background colour.',
      kind: 'rule',
      html:
        `<div class="wash" data-k>${skylineBand}</div>` +
        panel('a', sumiFace, '', '') +
        panel('b', gate, '', '') +
        sfx('夜', 'right:46px;top:44px;font-size:150px', 'spot'),
      css: '.page{padding:0}.wash{position:relative;height:430px;overflow:hidden}.panel{position:absolute;bottom:30px;height:400px}.a{left:30px;width:300px}.b{right:30px;width:226px;height:340px}',
      given: '.page { --spot: #eeb102; }',
      selector: '.wash',
      start: 'background-color: var(--spot);',
      answer: 'background-color: color-mix(in oklab, var(--spot), black 40%);',
      also: 'background-color: color-mix(in oklab, var(--spot) 60%, black);',
      wrong: [
        'background-color: var(--spot);',
        'background-color: color-mix(in oklab, var(--spot), black);',
        'opacity: .6;',
      ],
      look: { '.wash': ['background-color'] },
      noDraft: true,
      hints: [
        'color-mix(in SPACE, COLOUR, COLOUR PERCENT)',
        'The percentage belongs to the colour in front of it. What is missing goes to the other one.',
      ],
      why: 'color-mix() blends two colours in the space you name. oklab is built to match what we see, so the mix stays clean instead of turning muddy grey.',
      learn: {
        what: 'color-mix(in oklab, A, B 40%) blends 60% of A with 40% of B. It works with custom properties, so one brand colour can make all its shades.',
        code: '.button:hover {\n  background: color-mix(in oklab, var(--brand), white 15%);\n}',
        trap: 'Without a percentage it’s half and half. If both percentages add up to less than 100%, the result becomes see-through.',
        docs: 'css.types.color.color-mix',
        feature: 'color-mix',
      },
    },
    {
      slug: 'gradient',
      title: 'The sky falls',
      concept: 'linear-gradient()',
      story:
        'A sky is never one grey. It is ink at the top and paper at the horizon. Hakushi is somewhere in between, where one becomes the other.',
      task: 'Draw the sky as a background-image: from var(--ink) at the top to transparent at the bottom.',
      kind: 'rule',
      html:
        panel(
          'tall',
          sumiRoof,
          `<div class="sky" data-k></div>${cap('He is up there.', 'left:0;bottom:0')}`,
          '',
        ) + panel('low', crows, '', ''),
      css: '.tall{height:540px;margin-bottom:16px}.low{height:224px}.sky{position:absolute;inset:0 0 38% 0}',
      selector: '.sky',
      start: '',
      answer: 'background-image: linear-gradient(var(--ink), transparent);',
      also: 'background: linear-gradient(to bottom, var(--ink) 0%, transparent 100%);',
      wrong: [
        'background-image: linear-gradient(to top, var(--ink), transparent);',
        'background-image: linear-gradient(to right, var(--ink), transparent);',
        'background-color: var(--ink);',
      ],
      look: { '.sky': ['background-image'] },
      noDraft: true,
      hints: [
        'A gradient is an image, so it belongs in background-image.',
        'linear-gradient(first colour, last colour) runs from top to bottom by itself.',
      ],
      why: 'A gradient is an image the browser draws. Without a direction it runs from top to bottom. You can add “to right”, an angle, more colours, and a position for each colour.',
      learn: {
        what: 'linear-gradient(), radial-gradient() and conic-gradient() draw images from colours. They go wherever an image can go: backgrounds, masks, borders.',
        code: '.hero {\n  background:\n    linear-gradient(to top, #000a, transparent 60%),\n    url("city.jpg") center / cover;\n}',
        trap: 'You can’t animate a gradient directly. Animate a registered custom property inside it, or its background-position.',
        docs: 'css.types.gradient.linear-gradient',
        feature: 'gradients',
      },
    },
    {
      slug: 'screentone',
      title: 'Ten thousand dots',
      concept: 'background-size and repeat',
      story:
        'Tone is printed as dots: small and many for light, big and close for dark. Sumi has drawn one dot. It is as big as the wall.',
      task: 'The gradient draws one dot. Make each tile 10px by 10px, so it repeats.',
      kind: 'rule',
      html:
        panel('a', sumiDark, '<div class="tone" data-k></div>', '') +
        panel('b', hakushiMask, '<div class="tone" data-k></div>', '') +
        panel('c', train, sfx('ガタン', 'right:20px;bottom:14px;font-size:60px'), ''),
      css: '.page{display:grid;grid-template-columns:3fr 2fr;grid-template-rows:1fr 230px;gap:14px}.c{grid-column:1/-1}.tone{position:absolute;inset:0;z-index:1;clip-path:polygon(0 0,100% 0,100% 34%,0 62%)}.b .tone{clip-path:polygon(0 60%,100% 28%,100% 100%,0 100%)}',
      selector: '.tone',
      locked: ['background-image: radial-gradient(circle, var(--ink) 34%, transparent 36%);'],
      start: '',
      answer: 'background-size: 10px 10px;',
      also: 'background: radial-gradient(circle, var(--ink) 34%, transparent 36%) 0 0 / 10px 10px;',
      wrong: ['background-size: 10px;', 'background-size: cover;', 'background-repeat: repeat;'],
      look: { '.tone': ['background-size', 'background-image', 'background-repeat'] },
      noDraft: true,
      hints: [
        'Backgrounds repeat by default. The dot is just too big to repeat.',
        'background-size takes a width and a height. If you leave out the height, a gradient takes the full height.',
      ],
      why: 'A background image repeats until the box is full. With a 10px tile, one dot becomes a screentone. Write both numbers: with only one, the height is auto, and for a gradient that means the full height of the box.',
      learn: {
        what: 'background-size sets the size of one tile: lengths, cover or contain. background-repeat decides how the tiles fill the box.',
        code: '.dots {\n  background: radial-gradient(circle, #0003 1px, transparent 2px)\n    0 0 / 16px 16px;\n}',
        trap: 'In the short form background, the size comes after the position with a slash: 0 0 / 16px 16px.',
        docs: 'css.properties.background-size',
        feature: 'background-size',
      },
    },
    {
      slug: 'clip-path',
      title: 'The slanted cut',
      concept: 'clip-path',
      story:
        'Straight panels are calm. When blades cross, the frame itself is cut. Artists call it naname, the slant. The blue line shows where the cut goes.',
      task: 'Cut the upper panel along the blue line. Its corners: 0 0, 100% 0, 100% 60%, 0 100%.',
      kind: 'rule',
      html: `<div class="strike" data-k>${duel}</div><div class="answer">${slash}</div><svg class="guide" viewBox="0 0 540 500" aria-hidden="true"><path d="M-14 510L560 284" stroke="#3d8fe0" stroke-width="3" stroke-dasharray="10 7"/><text x="14" y="482" fill="#3d8fe0">0 100%</text><text x="440" y="292" fill="#3d8fe0">100% 60%</text></svg>${sfx('キィン', 'right:40px;bottom:60px', 'spot')}`,
      css: '.strike,.answer{position:absolute;left:30px;width:540px;overflow:hidden}.strike{top:30px;height:500px;z-index:2;background:var(--paper)}.answer{top:346px;height:464px;clip-path:polygon(0 42.5%,100% 0,100% 100%,0 100%)}.guide{position:absolute;z-index:3;left:30px;top:30px;width:540px;height:500px;overflow:visible;font:600 17px "Klee One"}',
      selector: '.strike',
      start: '',
      answer: 'clip-path: polygon(0 0, 100% 0, 100% 60%, 0 100%);',
      also: 'clip-path: polygon(0% 0%, 100% 0%, 100% 60%, 0% 100%);',
      wrong: [
        'clip-path: polygon(0 0, 100% 0, 100% 100%, 0 60%);',
        'clip-path: inset(0 0 40% 0);',
        'transform: skewY(-10deg);',
      ],
      look: { '.strike': ['clip-path'] },
      noDraft: true,
      hints: [
        'polygon() takes corner points: x, a space, then y. Commas go between the points.',
        'Go around clockwise from the top left, in the order the task gives you.',
      ],
      why: 'clip-path shows only what is inside the shape. The box keeps its old size, so nothing around it moves. Clicks outside the shape don’t count.',
      learn: {
        what: 'clip-path cuts an element to a shape: polygon(), circle(), inset(), path() or shape(). The layout doesn’t change.',
        code: '.banner {\n  clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);\n}',
        trap: 'box-shadow and outlines are cut off too. Put filter: drop-shadow() on a parent instead.',
        docs: 'css.properties.clip-path',
        feature: 'clip-path',
      },
    },
    {
      slug: 'blend',
      title: 'The white sheet',
      concept: 'mix-blend-mode',
      story:
        'Beta throws a whole sheet of tone over the page. The dots are perfect, but the paper around them is white, and the city below is gone.',
      task: 'Blend the sheet with the page: white should disappear, black should stay.',
      kind: 'rule',
      html:
        panel(
          'all',
          cityDay,
          `<div class="sheet" data-k></div>${say('Now it is night.', 'left:44px;top:60px')}`,
          '',
        ) + panel('low', sumiEyes, '', ''),
      css: '.all{height:560px;margin-bottom:16px}.low{height:204px}.sheet{position:absolute;inset:0;background:radial-gradient(circle,#15131f 44%,#fff 47%) 0 0/9px 9px}',
      selector: '.sheet',
      start: '',
      answer: 'mix-blend-mode: multiply;',
      also: 'mix-blend-mode: darken;',
      wrong: ['mix-blend-mode: screen;', 'opacity: .5;', 'mix-blend-mode: normal;'],
      look: { '.sheet': ['mix-blend-mode'] },
      noDraft: true,
      hints: [
        'Image editors have the same modes. One of them is made for laying tone over line art.',
        'It multiplies the colours. White is 1, so it changes nothing. Black is 0.',
      ],
      why: 'multiply multiplies each colour with the one below. White counts as 1 and leaves things alone, black counts as 0 and stays black. This is how digital manga tools put tone over lines.',
      learn: {
        what: 'mix-blend-mode mixes an element’s colours with what is behind it: multiply darkens, screen lightens, difference inverts.',
        code: '.logo {\n  mix-blend-mode: difference;\n  color: white;\n}',
        trap: 'It blends only inside its own stacking context. isolation: isolate on the parent keeps the effect from leaking out.',
        docs: 'css.properties.mix-blend-mode',
        feature: 'mix-blend-mode',
      },
    },
  ],
};
