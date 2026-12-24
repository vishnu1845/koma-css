<h1 align="center">KOMA</h1>
<p align="center"><strong>The CSS manga you play.</strong></p>
<p align="center"><a href="https://vishnu1845.github.io/koma-css/"><strong>Play it now</strong></a></p>

![Cover of KOMA: Sumi on a rooftop in front of the moon, with a pen as tall as she is](docs/images/cover.png)

A city drawn on paper has lost all its styles. Every page of this manga arrives broken. You write the CSS, and the page is inked.

60 pages take you from your first box to scroll-driven animations, and then through Sass, Tailwind and Bootstrap. There is nothing to install and no account.

![Playing a page: typing grid-template-areas moves the panels onto the blue pencil lines](docs/images/play.gif)

## How it works

Manga artists sketch in light blue and draw over it in black. Here the blue sketch is the target, and your CSS is the ink.

- **It looks at the page, not at your text.** Every page has a hidden twin with the right CSS. KOMA compares where the boxes are, how they look and what is on top. `justify-content: space-between` and `gap: 65px` can both be right.
- **It runs the real thing.** Sass and Tailwind are compiled in your browser while you type. Bootstrap is Bootstrap.
- **It explains after you win.** Two hints, then the answer if you want it. When a page is inked, you read why it worked.
- **You keep the manga.** Every page you solve goes into your own volume, drawn with your CSS.

## The volume

| | Chapter | You learn |
| --- | --- | --- |
| 1 | The Blank Page | size, padding, margin, `box-sizing`, `display: none` |
| 2 | True Names | classes, combinators, `:nth-child()`, `:not()`, `:has()` |
| 3 | The Court of Rules | specificity, inheritance, custom properties, `@layer`, `@scope` |
| 4 | The Straight Blade | flexbox |
| 5 | The Panel Master | grid, areas, `auto-fit`, subgrid |
| 6 | Break the Frame | containing blocks, `overflow`, stacking contexts, anchor positioning |
| 7 | Ink and Tone | `color-mix()`, gradients, `clip-path`, blend modes |
| 8 | Speed | transforms, 3D, transitions, `steps()`, scroll-driven animations |
| 9 | One Page, Every Screen | `aspect-ratio`, `clamp()`, container queries, `writing-mode` |
| 10 | The Forge | Sass: nesting, maps, mixins, functions, modules |
| 11 | The Quick Hand | Tailwind CSS 4: utilities, `@theme`, variants |
| 12 | The Old Guild | Bootstrap 5.3: columns, utilities, component variables |

The **Codex** has the same 60 ideas without the game: what it is, a short example, the mistake people make, and browser support from the official Baseline data.

| | |
| --- | --- |
| ![Sumi steps out of her panel](docs/images/frame-overflow.png) | ![A sound effect hits the page](docs/images/speed-transform.png) |

## Run it

```bash
npm install
npm start          # http://localhost:4200
```

## Built with

Angular 22 (standalone, signals, zoneless, prerendered to static HTML) and TypeScript. All art is SVG written in code, there are no image files in the game. Each manga page lives in its own shadow root, so your CSS can't break the site around it.

```bash
npm run check:levels   # proves every page in a real browser
npm run test:ci        # unit tests
npm run lint
npm run build          # 124 static pages in dist/koma-css/browser
npm run e2e            # plays all 60 pages on the finished site
```

`check:levels` opens each page and tries it out: the start must fail, both answers must pass, and at least three tempting wrong answers must fail.

Want to add a page or fix a sentence? Start with [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md). How the engine works is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Also by the author

- [NgMastery](https://github.com/vishnu1845/ng-mastery): Angular 22, every lesson with a live demo
- [JSProof](https://github.com/vishnu1845/js-proof): JavaScript, proven in your browser

Built by **Vishnu Bandgar**, Software Developer: [GitHub](https://github.com/vishnu1845), [LinkedIn](https://www.linkedin.com/in/vishnu-bandgar)

MIT License. Fonts: Dela Gothic One, Klee One, Zen Kaku Gothic New and Geist Mono, SIL Open Font License.
