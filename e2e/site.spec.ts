import { expect, type Page, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { PAGES } from '../src/app/volume/volume';

// The folder the site was built for: / or /koma-css/
const dist = 'dist/koma-css/browser';
const base = /<base href="([^"]+)"/.exec(readFileSync(`${dist}/index.html`, 'utf8'))?.[1] ?? '/';
const at = (path: string): string => base + path.replace(/^\//, '');
const paths = [...readFileSync(`${dist}/sitemap.xml`, 'utf8').matchAll(/<loc>([^<]+)/g)]
  .map(([, url]) => url)
  .map((url, _, all) => url.slice(all[0].length - 1));

const watch = (page: Page): string[] => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  return problems;
};
const editor = (page: Page) => page.locator('app-code-field textarea');
const status = (page: Page) => page.locator('.status');

test('every page opens without errors, has its own title and fits the screen', async ({ page }) => {
  test.setTimeout(300_000);
  const problems = watch(page);
  const titles = new Set<string>();
  for (const path of paths) {
    await page.goto(at(path));
    await expect(page.locator('h1')).toHaveCount(1);
    // Leaving while the scripts still load is an error in WebKit, not a problem of the page
    await page.waitForLoadState('networkidle');
    titles.add(await page.title());
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow, `${path} scrolls sideways`).toBeLessThanOrEqual(0);
  }
  expect(titles.size).toBe(paths.length);
  expect(problems).toEqual([]);
});

test('solve a page: wrong first, then right, then turn the page', async ({ page }) => {
  const problems = watch(page);
  await page.goto(at('/play/blank/height'));
  await expect(status(page)).toHaveText('0 of 2 boxes are on the blue lines');
  await editor(page).fill('heigt: 500px;');
  await expect(page.locator('.message')).toContainText('heigt');
  await editor(page).fill('height: 500px;');
  await expect(status(page)).toHaveText('The page is inked.');
  await page.getByRole('button', { name: 'Turn the page' }).click();
  await expect(page).toHaveURL(/blank\/padding/);
  await expect(page.locator('h1')).toHaveText('Words against the wall');
  await expect(editor(page)).toHaveValue('');
  expect(problems).toEqual([]);
});

test('a click works while the page is still turning', async ({ page }) => {
  await page.goto(at('/play/blank/height'));
  await expect(status(page)).toHaveText(/boxes/);
  await page.getByRole('link', { name: /^Skip to/ }).click();
  await expect(page.locator('h1')).toHaveText('Words against the wall');
  const { x, y, turning } = await page.evaluate(() => {
    const button =
      document.querySelector('.actions button')?.getBoundingClientRect() ?? new DOMRect();
    return {
      x: button.x + button.width / 2,
      y: button.y + button.height / 2,
      turning: document
        .getAnimations()
        .some(({ effect }) => (effect as KeyframeEffect).pseudoElement?.includes('manga')),
    };
  });
  test.skip(!turning, 'the page turned before we could click');
  await page.mouse.click(x, y);
  await expect(page.locator('.hints li')).toHaveCount(1);
});

test('hints open one at a time, the answer comes last', async ({ page }) => {
  await page.goto(at('/play/blade/flex'));
  await page.getByRole('button', { name: 'Give me a hint' }).click();
  await expect(page.locator('.hints li')).toHaveCount(1);
  await page.getByRole('button', { name: 'Give me a hint' }).click();
  await page.getByRole('button', { name: 'Show the answer' }).click();
  await expect(page.locator('.hints li')).toHaveCount(3);
  await expect(page.locator('.hints')).toContainText('display: flex;');
});

test('a solved page is still there after a reload, and in the volume', async ({ page }) => {
  await page.goto(at('/play/names/class'));
  await editor(page).fill('.sumi');
  await expect(status(page)).toHaveText('The page is inked.');
  await page.reload();
  await expect(editor(page)).toHaveValue('.sumi');
  await expect(status(page)).toHaveText('The page is inked.');
  await page.goto(at('/volume'));
  await expect(page.locator('header p')).toContainText('1 of 60 pages are inked');
});

test('all 60 pages can be played from the first to the last', async ({ page }) => {
  test.setTimeout(300_000);
  const problems = watch(page);
  await page.goto(at(`/play/${PAGES[0].id}`));
  let solved = 0;
  for (const { id, level, number } of PAGES) {
    await expect(page.locator('h1')).toHaveText(level.title);
    await expect(status(page), `${id} is solved before anybody typed`).not.toHaveText(
      /^$|The page is inked/,
      { timeout: 15_000 },
    );
    // An older browser says so and lets the reader go on
    const tooOld = (await status(page).textContent())?.includes('doesn’t know this feature');
    if (!tooOld) {
      solved++;
      await editor(page).fill(level.answer);
      await expect(status(page), id).toHaveText('The page is inked.', { timeout: 15_000 });
    }
    await page
      .getByRole('button', { name: number === 60 ? 'Read your volume' : 'Turn the page' })
      .click();
  }
  await expect(page.locator('header p')).toContainText(
    solved === 60 ? 'All 60 pages are inked' : `${solved} of 60 pages are inked`,
  );
  expect(problems).toEqual([]);
});

for (const [name, path, code] of [
  [
    'Sass',
    '/play/forge/nesting',
    '.panel {\n  &.night {\n    border: 14px double var(--spot);\n  }\n}',
  ],
  ['Tailwind', '/play/hand/utilities', 'flex gap-3'],
  ['Bootstrap', '/play/guild/columns', 'col-8'],
  ['stacking', '/play/frame/stacking', 'z-index: 3;'],
])
  test(`${name} works on the live page`, async ({ page }) => {
    const problems = watch(page);
    await page.goto(at(path));
    await editor(page).fill(code);
    await expect(status(page)).toHaveText('The page is inked.', { timeout: 15_000 });
    expect(problems).toEqual([]);
  });

test('the codex finds an idea', async ({ page }) => {
  await page.goto(at('/codex'));
  await page.getByLabel('Find an idea').fill('mixin');
  await expect(page.locator('main li')).toHaveCount(2);
  await page.getByLabel('Find an idea').fill('zzz');
  await expect(page.locator('main')).toContainText('Nothing here');
});

test('an unknown address shows the blank page', async ({ page }) => {
  const response = await page.goto(at('/play/blank/nowhere'));
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('This page is blank');
});
