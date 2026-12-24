# Architecture

KOMA is a static Angular 22 site. The game engine in `src/app/engine` knows nothing about Angular, so the checks can run it alone.

```text
src/app/
├── art/        every drawing, as SVG in code (draw.ts = helpers, people.ts, places.ts)
├── engine/     level.ts (format) · scene.ts (one page) · judge.ts · compile.ts · page-style.ts
├── volume/     one file per chapter · volume.ts (the list) · facts.ts (generated)
├── core/       progress, seo, highlight, lint, browser support
├── shared/     stage (page + blue pencil), code field, code view, site bar
└── pages/      home, play, volume reader, codex, 404
```

## What happens when you type

1. `Stage` gives the text to `Scene.apply()`.
2. The scene puts it on the page, depending on the level's `kind`:

| kind | The player types | How it gets in |
| --- | --- | --- |
| `rule` | declarations | `rule.style.cssText`, so it can never leave its rule |
| `select` | a selector | `querySelectorAll` |
| `sheet` | part of a stylesheet | a `<style>` in the shadow root |
| `scss` | Sass | compiled with `sass`, then like `sheet` |
| `classes` | Tailwind or Bootstrap classes | the `class` of the elements with `data-edit` |
| `theme` | an `@theme` block | Tailwind's `compile()` |

3. `judge()` compares the page with its twins. A twin is the same page with `answer` or `also` applied, hidden but laid out. The page wins when it matches one of them.
4. `Stage` draws the target of every wrong box in blue pencil.

## What the judge compares

- the box of every element with `data-k` (2.5px tolerance)
- the computed properties in `look` (3% tolerance for numbers)
- what is painted on top at the points in `front`, with `elementFromPoint`

## Things that took time to find

- **`@property` doesn't work inside a shadow root.** Tailwind needs it, so `compile.ts` registers those rules on the document.
- **Bootstrap and Tailwind write `:root`.** In a shadow root that must be `:host`.
- **An animation keeps its old clock** when only `animation-timeline` changes. `applyRule` empties the rule and reads a size first, so it starts fresh.
- **`elementFromPoint` finds nothing during a view transition.** The stage looks again until the page has turned.
- **Page styles live in `@layer koma`,** so any CSS of a level or a player wins without tricks.

## Hosting

The site runs on GitHub Pages: https://vishnu1845.github.io/koma-css/

Every push to `main` runs `.github/workflows/check.yml`. Only when all checks are green does it deploy the exact files that were tested.

- `npm run build:pages` builds for the folder `/koma-css/`, `npm run build` for the root of a domain.
- `npm run preview` and `npm run e2e` read the folder from the build, so they work with both.
- Moving to another address: change `SITE_URL` in `src/app/core/site.ts`.
