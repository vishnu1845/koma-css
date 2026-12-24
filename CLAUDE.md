# KOMA: guide for Claude

KOMA is a manga you play: 60 broken pages, fixed with the reader's CSS. By Vishnu, sibling of NgMastery and JSProof. Read `docs/ARCHITECTURE.md` and `docs/CONTENT-GUIDE.md` before changing anything.

## Working with Vishnu

- Short, casual replies. All text on the site is in simple English.
- **Never commit or push.** He does that himself. When the checks are green, stop and give him a one-line commit message.
- The simplest code that works. Section comments like `// SECTION NAME`. No line without a reason.
- In public text he is a "Software Developer".

## Done means

`npm run format`, `npm run lint`, `npm run test:ci`, `npm run check:levels`, `npm run build`, `npm run e2e`, all green. Set `CHROME_PATH` when Playwright can't download its browsers. Look at the page too: `--shots=dir` saves pictures.

## The look

Black ink, paper, one colour per chapter. Rebecca purple is the brand. Square corners, thick borders, no shadows or gradients in the interface. Serious, never cute. All characters are original: Sumi (the inker), Waku (the panel master), Beta (solid black), Tone (Tailwind), Hakushi (the blank page). Never draw or name a character from an existing manga or anime.
