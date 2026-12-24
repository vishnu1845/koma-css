import {
  beta,
  hakushiMask,
  slash,
  sumiBack,
  sumiDark,
  sumiEyes,
  sumiFace,
  waku,
} from '../art/people';
import { alley, cityNight, crows, gate, impact, nib, storm, train } from '../art/places';
import type { Chapter } from '../engine/level';
import { cap, cutout, panel, say, sfx } from './parts';

const SASS = 'https://sass-lang.com/documentation/';

export const forge: Chapter = {
  slug: 'forge',
  number: 10,
  title: 'The Forge',
  kanji: '鍛冶',
  about: 'Sass',
  intro:
    'Sass is where CSS is made before the browser sees it. Loops, functions, modules. You write less, and the file that comes out is plain CSS. What you type here is compiled live.',
  paper: '#fbeaf2',
  spot: '#cc5c94',
  levels: [
    {
      slug: 'nesting',
      title: 'The missing sign',
      concept: 'nesting and &',
      story:
        'Under the city there is a forge where pens are made. The smith reads Sumi’s first draft and shakes her head. “One sign is missing. Without it you talk to the wrong one.”',
      task: 'The rule should style panels that also have the class night. Now it looks for .night inside a panel.',
      kind: 'scss',
      html:
        panel('night', sumiDark, '', 'data-k') +
        panel('', nib, sfx('カン', 'right:16px;top:14px;font-size:58px'), 'data-k') +
        panel('', waku, '', 'data-k') +
        panel('night', hakushiMask, '', 'data-k'),
      css: '.page{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:16px}',
      start: '.panel {\n  .night {\n    border: 14px double var(--spot);\n  }\n}',
      answer: '.panel {\n  &.night {\n    border: 14px double var(--spot);\n  }\n}',
      also: '.panel.night {\n  border: 14px double var(--spot);\n}',
      wrong: [
        '.panel {\n  .night {\n    border: 14px double var(--spot);\n  }\n}',
        '.panel {\n  & .night {\n    border: 14px double var(--spot);\n  }\n}',
        '.panel {\n  border: 14px double var(--spot);\n}',
      ],
      look: { '.panel': ['border-top-width', 'border-top-style'] },
      noDraft: true,
      hints: [
        'Nesting puts a space between the selectors: .panel .night.',
        '& stands for the selector outside. Without a space after it, both classes are on one element.',
      ],
      why: '& is replaced by the outer selector. &.night becomes .panel.night, one element with two classes. & .night, with a space, becomes .panel .night. Plain CSS can nest now too, with almost the same rules.',
      learn: {
        what: 'Nested rules are joined with a space. & stands for the outer selector and lets you join without one: &.open, &:hover, &::before.',
        code: '.button {\n  &:hover { … }\n  &.primary { … }\n  .icon { … }   // .button .icon\n}',
        trap: 'Building names like &__title works in Sass, but not in native CSS nesting.',
        docs: `${SASS}style-rules/parent-selector/`,
      },
    },
    {
      slug: 'each',
      title: 'Four fires',
      concept: 'maps and @each',
      story:
        'Four ovens, four temperatures, four colours. The smith never writes the same line twice. “If you repeat yourself, let the hammer do it.”',
      task: 'Inside the loop, write a rule for .panel.NAME that sets the background to that colour.',
      kind: 'scss',
      before:
        '$fires: (\n  dawn: #f7b2c8,\n  noon: #cc5c94,\n  dusk: #7d2f58,\n  night: #2a1220\n);\n\n',
      html:
        ['dawn', 'noon', 'dusk', 'night']
          .map((name, i) =>
            panel(
              name,
              cutout(
                262,
                380,
                `<circle cx="131" cy="${150 + i * 26}" r="${92 - i * 14}" fill="var(--paper)"/><g transform="translate(150 380) scale(${0.8 + i * 0.12})">${sumiBack('var(--paper)')}</g>`,
              ),
              `<b>${name}</b>`,
            ),
          )
          .join('') +
        say(
          'Which one is hot enough?',
          'left:44px;top:44px;--tail:60%;max-width:190px;font-size:17px',
        ),
      css: '.page{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:16px}.panel .cut{inset:0}.panel b{position:absolute;z-index:3;left:0;bottom:0;padding:4px 16px 6px;background:var(--ink);color:var(--paper);font:400 26px/1.3 "Dela Gothic One",sans-serif}',
      start: '@each $name, $color in $fires {\n  \n}',
      answer:
        '@each $name, $color in $fires {\n  .panel.#{$name} {\n    background: $color;\n  }\n}',
      also: '@each $name, $color in $fires {\n  .#{$name} { background-color: $color; }\n}',
      wrong: [
        '@each $name, $color in $fires {\n  .panel.$name { background: $color; }\n}',
        '@each $name, $color in $fires {\n  .panel { background: $color; }\n}',
        '@each $name, $color in $fires {\n  .panel.#{$color} { background: $name; }\n}',
      ],
      look: { '.panel': ['background-color'] },
      noDraft: true,
      hints: [
        'The loop runs four times. Each time, $name and $color hold the next pair.',
        'To put a variable into a selector, wrap it: #{$name}',
      ],
      why: '@each walks through the map, one pair at a time, and writes four rules. In a selector, a variable needs #{ }, so Sass knows it is not just text.',
      learn: {
        what: 'A map stores pairs. @each goes through it and writes a rule for each. #{} puts a value into a selector or a name.',
        code: '$sizes: (sm: 8px, md: 16px, lg: 24px);\n@each $key, $value in $sizes {\n  .gap-#{$key} { gap: $value; }\n}',
        trap: 'A loop is short to write but long to ship. Look at the CSS that comes out.',
        docs: `${SASS}at-rules/control/each/`,
      },
    },
    {
      slug: 'mixin',
      title: 'The smith’s template',
      concept: '@mixin and @include',
      story:
        'She shows Sumi a template for slanted panels. One form, many angles. “You don’t learn a hundred cuts. You learn one, with a number in it.”',
      task: 'Use the mixin on both panels: .left leans -5deg, .right leans 5deg and moves down by 40px.',
      kind: 'scss',
      before: '@mixin slant($angle, $down: 0px) {\n  rotate: $angle;\n  translate: 0 $down;\n}\n\n',
      html:
        panel('top', gate, cap('The forge under the hill.', 'left:0;top:0'), '') +
        panel('left', slash) +
        panel('right', impact, sfx('ガキン', 'left:10px;bottom:20px;font-size:56px')),
      css: '.top{height:270px}.left,.right{position:absolute;top:350px;width:254px;height:390px}.left{left:36px}.right{right:36px}',
      start: '.left {\n  \n}\n\n.right {\n  \n}',
      answer: '.left {\n  @include slant(-5deg);\n}\n\n.right {\n  @include slant(5deg, 40px);\n}',
      also: '.left { @include slant($angle: -5deg); }\n.right { @include slant($down: 40px, $angle: 5deg); }',
      wrong: [
        '.left { @include slant(5deg); }\n.right { @include slant(-5deg, 40px); }',
        '.left { @include slant(-5deg); }\n.right { @include slant(5deg); }',
        '.left { @include slant(); }\n.right { @include slant(5deg, 40px); }',
      ],
      look: { '.panel': ['rotate', 'translate'] },
      hints: [
        '@include runs a mixin: @include name(value);',
        'The second value has a default of 0px, so .left only needs one.',
      ],
      why: 'A mixin is a block of declarations with parameters. $down has a default, so you can leave it out. In a call you can also name the arguments, and then the order doesn’t matter.',
      learn: {
        what: '@mixin saves a block of styles under a name, @include puts it in. It can take arguments, with defaults, and even a whole block with @content.',
        code: '@mixin from($width) {\n  @media (min-width: $width) { @content; }\n}\n.nav { @include from(800px) { display: flex; } }',
        trap: 'Every @include copies the whole block into the CSS. If nothing changes between the calls, a normal class is smaller.',
        docs: `${SASS}at-rules/mixin/`,
      },
    },
    {
      slug: 'function',
      title: 'A sixth, a third, a half',
      concept: '@function and sass:math',
      story:
        'A row is cut into six parts. The smith wants 1, then 2, then 3 of them. “Tell me the parts. I don’t want to hear about percent.”',
      task: 'Finish the function: part(1) is one sixth of 100%, part(3) is half.',
      kind: 'scss',
      before: "@use 'sass:math';\n\n",
      after: '\n\n.a { width: part(1); }\n.b { width: part(2); }\n.c { width: part(3); }',
      html: `<div class="row">${panel('a', alley)}${panel('b', sumiFace)}${panel('c', beta)}</div><div class="row">${panel('c', cityNight)}${panel('b', nib)}${panel('a', storm)}</div><div class="row">${panel('b', crows)}${panel('c', train)}${panel('a', hakushiMask)}</div>`,
      css: '.row{display:flex;height:260px}.row .panel{flex:none}',
      start: '@function part($n) {\n  @return 10%;\n}',
      answer: '@function part($n) {\n  @return math.div($n, 6) * 100%;\n}',
      also: '@function part($n) {\n  @return calc($n / 6 * 100%);\n}',
      wrong: [
        '@function part($n) {\n  @return 10%;\n}',
        '@function part($n) {\n  @return math.div($n, 6);\n}',
        '@function part($n) {\n  @return math.div(6, $n) * 100%;\n}',
      ],
      hints: [
        'math.div(a, b) divides a by b.',
        'n divided by 6 gives a number like 0.1667. Multiply it by 100%.',
      ],
      why: 'A function returns a value, a mixin writes styles. math.div is the clear way to divide, because a plain slash already means something in CSS, like in 16 / 9.',
      learn: {
        what: '@function calculates a value you can use anywhere. sass:math, sass:color, sass:map and others are built-in modules.',
        code: "@use 'sass:math';\n@function rem($px) {\n  @return math.div($px, 16px) * 1rem;\n}\nh1 { font-size: rem(40px); }",
        trap: 'Sass calculates while it compiles. It doesn’t know the width of the screen. For that, use calc().',
        docs: `${SASS}at-rules/function/`,
      },
    },
    {
      slug: 'use',
      title: 'Ink from another room',
      concept: '@use and modules',
      story:
        'The black ink is in another room, in a file called ink. Sumi reaches for $night, and there is nothing there. “You have to say where you take it from.”',
      task: 'Load the module ink, then read its variable $night with the name of the module in front.',
      kind: 'scss',
      modules: { ink: '$night: #15131f;\n$rose: #cc5c94;\n' },
      given: '// ink.scss\n$night: #15131f;\n$rose:  #cc5c94;',
      html:
        panel('a', sumiEyes, '', '') +
        `<div class="pool" data-k>${sfx('墨', 'left:36px;top:40px;font-size:230px', 'spot')}${cap('The deepest black in Koma.', 'right:0;bottom:0', 'light')}</div>` +
        panel('b', nib, '', ''),
      css: '.page{display:grid;grid-template-columns:3fr 2fr;grid-template-rows:200px 1fr;gap:16px}.a{grid-column:1/-1}.pool{position:relative;border:4px solid var(--ink)}',
      start: '.pool {\n  background: $night;\n}',
      answer: "@use 'ink';\n\n.pool {\n  background: ink.$night;\n}",
      also: "@use 'ink' as *;\n\n.pool {\n  background: $night;\n}",
      wrong: [
        '.pool {\n  background: $night;\n}',
        "@use 'ink';\n\n.pool {\n  background: $night;\n}",
        "@use 'ink';\n\n.pool {\n  background: ink.$rose;\n}",
      ],
      look: { '.pool': ['background-color'] },
      noDraft: true,
      hints: [
        "The first line of the file: @use 'ink';",
        'Then read the variable like this: ink.$night',
      ],
      why: '@use loads a file once and keeps its names in a namespace, so two files can both have a $night. The old @import put everything in one big bag. Sass is removing it.',
      learn: {
        what: "@use 'file' loads a module. Its variables, functions and mixins are read as file.$name. @forward passes a module on to others.",
        code: "@use 'tokens' as t;\n@use 'mixins';\n\n.card {\n  color: t.$ink;\n  @include mixins.shadow;\n}",
        trap: '@use must come before every other rule in the file, apart from @forward.',
        docs: `${SASS}at-rules/use/`,
      },
    },
  ],
};
