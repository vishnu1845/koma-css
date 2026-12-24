import { sumiEyes, sumiFace, sumiRoof, hakushi, hakushiMask } from '../art/people';
import { cityBlank, cityDay, cityNight, nib } from '../art/places';
import type { Chapter } from '../engine/level';
import { cap, panel, say, sfx } from './parts';

export const blank: Chapter = {
  slug: 'blank',
  number: 1,
  title: 'The Blank Page',
  kanji: '白紙',
  about: 'The box model',
  intro:
    'Every element is a box. Before you can draw anything, you need to know how big a box is, what is inside it, and what is around it.',
  paper: '#f4f2ee',
  spot: '#9d97b8',
  levels: [
    {
      slug: 'height',
      title: 'A panel with no height',
      concept: 'width and height',
      story:
        'Koma is a city drawn on paper. One night something called Hakushi, the blank page, walks through it and takes every style away. The first panel folds flat.',
      task: 'Open the first panel. Give it a height of 500px.',
      kind: 'rule',
      html:
        panel('city', cityNight, cap('Koma. A city drawn by hand.', 'left:0;top:0')) +
        panel('eyes', sumiEyes),
      css: '.eyes{height:264px;margin-top:16px}',
      given: '<div class="panel city">…</div>\n<div class="panel eyes">…</div>',
      selector: '.city',
      start: '',
      answer: 'height: 500px;',
      also: 'min-height: 500px;',
      wrong: ['height: 500;', 'width: 500px;', 'height: 100%;'],
      hints: [
        'A block takes the full width by itself, but its height comes from its content. This panel has no content that holds it open.',
        'Write the property, a colon, the number with its unit, and a semicolon.',
      ],
      why: 'A block box is as wide as its parent and as tall as its content. The art here is absolutely positioned, so it doesn’t count as content, and the box closed to its 8px of border.',
      learn: {
        what: 'A block is as wide as its parent and as tall as its content. width and height replace those automatic sizes.',
        code: '.hero {\n  min-height: 500px;\n}',
        trap: 'height: 100% only works when the parent has a height of its own. For content that can grow, use min-height, so text never spills out.',
        docs: 'css.properties.height',
      },
    },
    {
      slug: 'padding',
      title: 'Words against the wall',
      concept: 'padding',
      story:
        'The people of Koma forget their own faces. Only one letter is left on the street, and its words are pressed against the edge of the paper.',
      task: 'Give the letter room inside: 24px above and below, 32px on the left and right.',
      kind: 'rule',
      html: panel(
        'street',
        cityBlank,
        `<div class="letter" data-k>To whoever still has ink,<br><br>He erased the walls first. Then the windows. Then us.<br><br>If you can read this, you can draw us back.</div>`,
      ),
      css: '.street{height:780px}.letter{position:absolute;left:36px;top:44px;width:330px;background:var(--paper);border:3px solid var(--ink);font-size:20px}',
      given: '.letter {\n  width: 330px;\n  border: 3px solid black;\n}',
      selector: '.letter',
      start: '',
      answer: 'padding: 24px 32px;',
      also: 'padding-block: 24px; padding-inline: 32px;',
      wrong: ['padding: 24px;', 'padding: 32px 24px;', 'margin: 24px 32px;'],
      look: { '.letter': ['padding-top', 'padding-right', 'padding-bottom', 'padding-left'] },
      hints: [
        'Space inside the border is padding. Space outside it is margin.',
        'With two values, the first is top and bottom, the second is left and right.',
      ],
      why: 'Padding is the space between the content and the border, and the background fills it. Two values mean “top and bottom”, then “left and right”.',
      learn: {
        what: 'Padding is the space between a box’s content and its border. The box’s background covers it.',
        code: '.card {\n  padding: 24px 32px; /* block, inline */\n}',
        trap: 'A percentage padding is always measured from the parent’s width, also for the top and the bottom.',
        docs: 'css.properties.padding',
      },
    },
    {
      slug: 'margin',
      title: 'The gutter',
      concept: 'margin and collapsing',
      story:
        'The space between two panels is called the gutter. It is where time passes. Without it, a face, a mask and a pen are only one black block.',
      task: 'Make every gutter exactly 24px. Each panel already has a margin-top of 12px, so check your result against the blue pencil.',
      kind: 'rule',
      html:
        panel('a', sumiEyes) +
        panel('b', hakushiMask, say('Who still holds a pen?', 'right:26px;top:36px')) +
        panel('c', nib, sfx('ポタ', 'right:36px;bottom:26px')),
      css: '.panel{height:236px;margin-top:12px}',
      selector: '.panel',
      locked: ['margin-top: 12px;'],
      start: '',
      answer: 'margin-bottom: 24px;',
      also: 'margin-block: 12px 24px;',
      wrong: ['margin-bottom: 12px;', 'margin-bottom: 36px;', 'padding-bottom: 24px;'],
      hints: [
        'Two vertical margins that touch don’t add up. The bigger one wins.',
        'The gap should be 24px. 12px loses against it, so write the full size.',
      ],
      why: 'Vertical margins of neighbouring blocks collapse into one, and the larger one wins: 24 against 12 gives 24, not 36. Flex and grid items don’t collapse, which is one reason gap is so pleasant.',
      learn: {
        what: 'Margin is the space outside the border. When two vertical margins touch, they collapse: only the bigger one counts.',
        code: 'p { margin-block: 16px; }\n/* 16px between paragraphs, not 32px */',
        trap: 'A child’s top margin can also escape through its parent. Padding, a border, or display: flow-root on the parent keeps it in.',
        docs: 'css.properties.margin',
      },
    },
    {
      slug: 'box-sizing',
      title: 'Half and half is too much',
      concept: 'box-sizing',
      story:
        'Two witnesses, one page. Sumi, who still has ink, and the thing that wants it. Each gets half of the row, yet they don’t fit next to each other.',
      task: 'Each panel is 50% wide, but the second one dropped down. Make the width include the border.',
      kind: 'rule',
      html:
        panel('half', sumiFace) +
        panel('half', hakushi) +
        panel('wide', cityBlank, cap('He is not angry. He is only empty.', 'right:0;bottom:0')),
      css: '.half{float:left;box-sizing:content-box}.wide{clear:both;height:330px;top:14px}',
      selector: '.half',
      locked: ['width: 50%;', 'height: 420px;', 'border: 4px solid;'],
      start: '',
      answer: 'box-sizing: border-box;',
      also: 'width: calc(50% - 8px); height: 412px;',
      wrong: ['width: 48%;', 'box-sizing: content-box;', 'border-width: 1px;'],
      hints: [
        'By default, width is only the content. 50% plus 8px of border, twice, is more than 100%.',
        'One property changes what width measures.',
      ],
      why: 'With the default content-box, padding and border are added on top of width. border-box counts them inside, so 50% + 50% is really 100%. Most projects set it on every element.',
      learn: {
        what: 'box-sizing decides what width and height measure: only the content (content-box) or everything up to the border (border-box).',
        code: '*, ::before, ::after {\n  box-sizing: border-box;\n}',
        trap: 'Margin is never included, in either mode. Two 50% boxes with a margin still don’t fit.',
        docs: 'css.properties.box-sizing',
        feature: 'box-sizing',
      },
    },
    {
      slug: 'display-none',
      title: 'The hole in the page',
      concept: 'display: none and visibility',
      story:
        'Hakushi hides a panel but leaves its space, so the story stops in the middle. Sumi climbs to the roof. She can’t jump over a hole in the page.',
      task: 'The hidden panel still takes up space. Remove its box completely.',
      kind: 'rule',
      html:
        panel('day', cityDay, cap('Before', 'left:0;top:0')) +
        panel('erased', '', '', '') +
        panel('roof', sumiRoof, cap('Then I will draw it again. All of it.', 'left:0;bottom:0')),
      css: '.panel{margin-bottom:16px}.day{height:240px}.erased{height:250px}.roof{height:524px}',
      selector: '.erased',
      locked: ['visibility: hidden;'],
      start: '',
      answer: 'display: none;',
      also: 'position: absolute;',
      wrong: ['opacity: 0;', 'height: 0;', 'visibility: collapse;'],
      hints: [
        'visibility: hidden hides the paint and keeps the box. So does opacity: 0.',
        'The property that decides what kind of box an element makes can also say: none.',
      ],
      why: 'display: none removes the box, so the next panel moves up. visibility: hidden and opacity: 0 only hide the paint: the space stays, and an element with opacity: 0 can even be clicked.',
      learn: {
        what: 'display: none removes an element’s box from the layout. visibility: hidden keeps the space. opacity: 0 keeps the space and the clicks.',
        code: '.menu { display: none; }\n.menu.open { display: block; }',
        trap: 'display: none also hides an element from screen readers. To hide text only visually, use a visually-hidden class.',
        docs: 'css.properties.display',
      },
    },
  ],
};
