import { hakushi, hakushiMask, slash, sumiBack, sumiEyes } from '../art/people';
import { cityDay, duel, storm } from '../art/places';
import { focusLines, frame, skyline, speedLines, splatter } from '../art/draw';
import type { Chapter } from '../engine/level';
import { cutout, panel, sfx } from './parts';

// Six drawings of one explosion, side by side in one strip
const strip = `<svg class="strip" viewBox="0 0 3240 500" width="3240" height="500" aria-hidden="true">${Array.from(
  { length: 6 },
  (_, i) =>
    `<svg x="${i * 540}" width="540" height="500" viewBox="0 0 540 500"><rect width="540" height="500" fill="${i === 2 ? 'var(--ink)' : 'var(--paper)'}"/>${i === 2 ? '' : focusLines(270, 250, 60 + i * 34, 520, 90, 200 + i, 1)}<circle cx="270" cy="250" r="${[6, 26, 130, 92, 58, 24][i]}" fill="var(${i === 2 ? '--paper' : '--spot'})"/>${splatter(270, 250, 40 + i * 48, 20 + i * 9, 300 + i, i === 2 ? 'var(--paper)' : 'var(--ink)')}</svg>`,
).join('')}</svg>`;
const river = frame(
  532,
  1700,
  `<rect width="532" height="1700" fill="var(--paper)"/><circle cx="380" cy="230" r="120" fill="var(--spot)"/>${skyline(532, 700, 90, 330, 71, 'var(--ink)', 'var(--paper)', 0.35)}<path d="M0 700H532V1700H0Z" fill="var(--ink)"/>${speedLines(532, 900, 120, 72, 'var(--paper)').replace('<path', '<path transform="translate(0 740)"')}`,
);

export const speed: Chapter = {
  slug: 'speed',
  number: 8,
  title: 'Speed',
  kanji: '疾風',
  about: 'Transforms and motion',
  intro:
    'Koma has a second meaning: one frame of an animation. A still page can only pretend to move. Yours really can.',
  paper: '#f9ece7',
  spot: '#e23a25',
  levels: [
    {
      slug: 'transform',
      title: 'A louder word',
      concept: 'transform',
      story:
        'The sound of the strike sits on the page like a price tag. In manga the sound is part of the drawing: it leans, it grows, it hits the reader first.',
      task: 'Rotate the sound by -12 degrees and make it 1.6 times as big.',
      kind: 'rule',
      html:
        panel('all', slash, '', '') +
        sfx('ズドン', 'left:120px;top:150px;font-size:92px', 'boom', 'data-k'),
      css: '.all{height:780px}',
      selector: '.boom',
      start: '',
      answer: 'transform: rotate(-12deg) scale(1.6);',
      also: 'rotate: -12deg; scale: 1.6;',
      wrong: [
        'transform: rotate(12deg) scale(1.6);',
        'transform: rotate(-12deg);',
        'transform: rotate(-12deg); transform: scale(1.6);',
      ],
      look: { '.boom': ['transform', 'rotate', 'scale'] },
      hints: [
        'transform takes functions, one after the other, with a space between them.',
        'A second transform line replaces the first. Put both functions in one line.',
      ],
      why: 'transform moves, turns and scales what is already painted. The layout doesn’t notice, so it stays fast. Two transform lines don’t add up: the second replaces the first. The newer rotate and scale properties are independent.',
      learn: {
        what: 'transform changes how an element is drawn, not where it sits in the layout: translate(), rotate(), scale(), skew().',
        code: '.card:hover {\n  translate: 0 -4px;\n  rotate: 1deg;\n}',
        trap: 'The functions run from right to left, so translate() rotate() and rotate() translate() end in different places.',
        docs: 'css.properties.transform',
        feature: 'transforms2d',
      },
    },
    {
      slug: 'perspective',
      title: 'The falling street',
      concept: 'perspective and 3D',
      story:
        'Hakushi folds the city. Panels turn away from the reader like doors. But they look squeezed, not deep. The page has no eye that looks at it.',
      task: 'The doors are already rotated in 3D. Give their parent a perspective of 700px.',
      kind: 'rule',
      html: `<div class="corridor">${panel('door left', cityDay)}${panel('door right', hakushi)}</div>${panel('low', storm, sfx('グワァ', 'left:24px;top:20px'), '')}`,
      css: '.corridor{position:relative;height:500px;margin-bottom:16px;background:var(--ink)}.door{position:absolute;top:36px;width:250px;height:428px}.left{left:12px;transform-origin:left;transform:rotateY(52deg)}.right{right:12px;transform-origin:right;transform:rotateY(-52deg)}.low{height:264px}',
      given: '.left  { transform: rotateY(52deg); }\n.right { transform: rotateY(-52deg); }',
      selector: '.corridor',
      start: '',
      answer: 'perspective: 700px;',
      also: 'perspective: 43.75rem;',
      wrong: [
        'perspective: 100px;',
        'transform: perspective(700px);',
        'transform-style: preserve-3d;',
      ],
      hints: [
        '3D needs a viewer. The property says how far away the eye is.',
        'It goes on the parent, so both doors share one eye.',
      ],
      why: 'perspective is the distance between the eye and the page. Small numbers look dramatic, big ones flat. On the parent, all children share one vanishing point.',
      learn: {
        what: 'perspective on a parent gives its 3D-transformed children depth. perspective-origin moves the eye.',
        code: '.scene { perspective: 800px; }\n.card  { transform-style: preserve-3d; transition: rotate .6s; }\n.card.flipped { rotate: y 180deg; }',
        trap: 'perspective as a property works on children. As a function, transform: perspective(700px) rotateY(…), it works on the element itself.',
        docs: 'css.properties.perspective',
        feature: 'transforms3d',
      },
    },
    {
      slug: 'transition',
      title: 'Between two states',
      concept: 'transition',
      story:
        'Her blade is here. Her blade is there. Nobody saw it move, so nobody believes it. The eye needs the way in between.',
      task: 'The blade jumps between two places. Move its translate over 400ms with ease-out.',
      kind: 'rule',
      html: `<div class="track" data-k>${duel}<div class="blade" data-toggle="there">${cutout(420, 60, '<path d="M0 26H270V34H0Z" fill="var(--ink)"/><path d="M266 12H296C340 12 380 22 418 30 380 38 340 48 296 48H266Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/><path d="M310 30H418" stroke="var(--ink)" stroke-width="3"/><circle cx="304" cy="30" r="5" fill="var(--ink)"/>')}</div></div>${panel('low', hakushiMask, '', '')}`,
      css: '.track{position:relative;height:500px;margin-bottom:16px;border:4px solid var(--ink);overflow:hidden}.low{height:264px}.blade{position:absolute;z-index:3;left:-20px;top:210px;width:420px;height:60px;translate:-260px 0}.blade.there{translate:150px 0}',
      given: '.blade       { translate: -260px 0; }\n.blade.there { translate: 150px 0; }',
      selector: '.blade',
      start: '',
      answer: 'transition: translate 400ms ease-out;',
      also: 'transition: translate .4s ease-out;',
      wrong: [
        'transition: translate 400;',
        'transition: color 400ms ease-out;',
        'animation: translate 400ms ease-out;',
      ],
      look: {
        '.blade': ['transition-property', 'transition-duration', 'transition-timing-function'],
      },
      noDraft: true,
      hints: [
        'transition: WHAT, HOW LONG, WHICH CURVE.',
        'A time always needs its unit: 400ms or .4s.',
      ],
      why: 'A transition runs when a value changes, for any reason: hover, a class, a media query. ease-out starts fast and lands softly, which feels right for things that react to a person.',
      learn: {
        what: 'transition says which property changes over time, how long it takes and with which curve.',
        code: '.button {\n  transition: background-color 160ms ease-out;\n}',
        trap: 'transition: all also moves things you didn’t think of. Name the properties, and prefer translate, scale and opacity: they are cheap to animate.',
        docs: 'css.properties.transition',
        feature: 'transitions',
      },
    },
    {
      slug: 'steps',
      title: 'Six drawings',
      concept: '@keyframes and steps()',
      story:
        'An animator doesn’t draw movement. She draws six pictures and lets your brain do the rest. Sumi has drawn all six. They slide past like a train.',
      task: 'The strip has 6 frames. Make the animation jump from frame to frame instead of sliding.',
      kind: 'rule',
      html: `<div class="screen" data-k><div class="film">${strip}</div></div>${panel('low', sumiEyes, '', '')}`,
      css: '@keyframes run{to{translate:-3240px 0}}.screen{width:540px;height:508px;border:4px solid var(--ink);overflow:hidden;margin-bottom:16px}.film{width:3240px;height:500px}.strip{display:block}.low{height:256px}',
      given: '@keyframes run {\n  to { translate: -3240px 0; }\n}\n/* 6 frames × 540px */',
      selector: '.film',
      locked: ['animation: run 900ms linear infinite;'],
      start: '',
      answer: 'animation-timing-function: steps(6);',
      also: 'animation-timing-function: steps(6, end);',
      wrong: [
        'animation-timing-function: steps(5);',
        'animation-timing-function: ease;',
        'animation-timing-function: step-end;',
      ],
      look: { '.film': ['animation-timing-function', 'animation-name', 'animation-duration'] },
      noDraft: true,
      hints: [
        'The timing function decides how the time between two keyframes is used.',
        'One of them cuts the time into equal jumps. You need one jump per frame.',
      ],
      why: 'steps(6) cuts the way into six jumps, so each frame stands still for a moment and then the next one is there. It is the oldest trick of animation, and it is one word of CSS.',
      learn: {
        what: '@keyframes describes the stations, animation plays them. steps(n) jumps instead of moving smoothly.',
        code: '@keyframes blink { 50% { opacity: 0; } }\n.cursor { animation: blink 1s steps(1) infinite; }',
        trap: 'Some people get sick from motion. Stop big movements inside @media (prefers-reduced-motion: reduce).',
        docs: 'css.types.easing-function.steps',
        feature: 'animations-css',
      },
    },
    {
      slug: 'scroll-timeline',
      title: 'You move the time',
      concept: 'scroll-driven animations',
      story:
        'The last trick is not hers. It is yours. In a manga the reader decides how fast the time goes, with the thumb. Scroll the panel.',
      task: 'Sumi’s fall is an animation. Tie it to the scroll position instead of the clock, then scroll the panel to try it.',
      kind: 'rule',
      html: `<div class="scroller" data-k tabindex="0"><div class="tall">${river}</div><div class="faller">${cutout(420, 460, `<g transform="translate(250 420) scale(1.1)">${sumiBack('var(--spot)')}</g>`)}</div></div>`,
      css: '@keyframes fall{from{translate:-120px 60px;rotate:-24deg}to{translate:130px 1160px;rotate:28deg}}.scroller{position:relative;height:780px;border:4px solid var(--ink);overflow-y:auto;overflow-x:hidden}.tall{position:relative;height:1700px}.faller{position:absolute;left:60px;top:0;width:420px;height:460px}',
      given:
        '@keyframes fall {\n  from { translate: -120px 60px; }\n  to   { translate: 130px 1160px; }\n}',
      selector: '.faller',
      locked: ['animation: fall 1s linear both;'],
      start: '',
      answer: 'animation-timeline: scroll();',
      also: 'animation-timeline: scroll(nearest block);',
      wrong: [
        'animation-timeline: scroll;',
        'animation-play-state: paused;',
        'animation-timeline: view();',
      ],
      look: { '.faller': ['animation-timeline', 'animation-name'] },
      noDraft: true,
      hints: [
        'Every animation has a timeline. Normally it is the clock.',
        'The function scroll() makes a timeline out of the nearest scroll box.',
      ],
      why: 'animation-timeline: scroll() swaps the clock for the scroll position: 0% at the top, 100% at the bottom. The browser runs it without JavaScript. view() does the same for an element passing through the window.',
      learn: {
        what: 'animation-timeline connects an animation to scrolling. scroll() follows a scroll box, view() follows an element as it enters and leaves.',
        code: '.progress {\n  animation: grow linear both;\n  animation-timeline: scroll(root);\n}\n@keyframes grow { from { scale: 0 1; } }',
        trap: 'The short form animation resets animation-timeline. Always write animation-timeline after it.',
        docs: 'css.properties.animation-timeline',
        feature: 'scroll-driven-animations',
      },
    },
  ],
};
