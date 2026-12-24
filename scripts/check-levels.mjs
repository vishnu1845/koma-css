// Proves every page of the volume in a real browser:
// the start doesn't pass, the answer passes, the other answer passes, the tempting ones don't.
//   node scripts/check-levels.mjs                 all pages, Chromium
//   node scripts/check-levels.mjs grid            only pages whose id contains "grid"
//   node scripts/check-levels.mjs --browser=all   Chromium, Firefox and WebKit
//   node scripts/check-levels.mjs --shots=dir     also save a picture of every finished page
import { build } from 'esbuild';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import * as playwright from 'playwright';

const args = process.argv.slice(2);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const filter = args.find((a) => !a.startsWith('--')) ?? '';
const browsers =
  option('browser') === 'all'
    ? ['chromium', 'firefox', 'webkit']
    : [option('browser') ?? 'chromium'];
const shots = option('shots');
if (shots) mkdirSync(shots, { recursive: true });

// SERVER: the engine and the pages, without Angular around them
const bundle = await build({
  stdin: {
    contents: `
      export { PAGES } from './src/app/volume/volume';
      export { Scene } from './src/app/engine/scene';
      export { judge, answersOf } from './src/app/engine/judge';
      export { isSupported } from './src/app/core/support';`,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true,
  splitting: true,
  format: 'esm',
  platform: 'browser',
  outdir: 'out',
  entryNames: 'koma',
  write: false,
});
const files = new Map(
  bundle.outputFiles.map((f) => [`/${f.path.split(/[\\/]/).pop()}`, f.contents]),
);
const fonts = readFileSync('src/styles/_fonts.scss', 'utf8')
  .replaceAll('../fonts/', '/fonts/')
  .replace(/^\/\/.*$/gm, '');
files.set('/koma.js', files.get('/koma.js') ?? files.get('/stdin.js'));
files.set(
  '/',
  `<!doctype html><meta charset="utf-8"><style>${fonts}body{margin:0}</style><div id="host"></div><div id="twins" style="position:absolute;left:700px;top:0"></div>`,
);
const LIB = {
  '/lib/bootstrap.min.css': 'node_modules/bootstrap/dist/css/bootstrap.min.css',
  '/lib/tailwind/theme.css': 'node_modules/tailwindcss/theme.css',
  '/lib/tailwind/utilities.css': 'node_modules/tailwindcss/utilities.css',
};
const type = (path) =>
  path.endsWith('.js')
    ? 'text/javascript'
    : path.endsWith('.css')
      ? 'text/css'
      : path.endsWith('.woff2')
        ? 'font/woff2'
        : 'text/html';
const server = createServer((req, res) => {
  const path = req.url ?? '/';
  const disk = LIB[path] ?? `src${path}`;
  const body = files.get(path) ?? (path !== '/' && existsSync(disk) ? readFileSync(disk) : null);
  res.writeHead(body ? 200 : 404, { 'content-type': type(path) }).end(body ?? '');
}).listen(0);
const url = `http://localhost:${server.address().port}/`;

let failed = 0;
for (const name of browsers) {
  const executablePath = name === 'chromium' ? process.env.CHROME_PATH : undefined;
  const browser = await playwright[name].launch({ executablePath });
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  const problems = [];
  const tooNew = [];
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  await page.goto(url);
  await page.evaluate(async () => {
    window.koma = await import('/koma.js');
    await Promise.all(
      ['Dela Gothic One', 'Klee One', 'Zen Kaku Gothic New'].map((f) =>
        document.fonts.load(`20px "${f}"`),
      ),
    );
  });
  const ids = (await page.evaluate(() => window.koma.PAGES.map((p) => p.id))).filter((id) =>
    id.includes(filter),
  );

  for (const id of ids) {
    const result = await page.evaluate(async (id) => {
      const { PAGES, Scene, judge, answersOf, isSupported } = window.koma;
      const { level, chapter } = PAGES.find((p) => p.id === id);
      // The site tells the reader the same thing instead of letting them guess
      if (!isSupported(level)) return null;
      const fresh = (parent) => {
        const host = document.createElement('div');
        parent.replaceChildren(host);
        return host;
      };
      const settle = () =>
        new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const twins = [];
      const rail = document.getElementById('twins');
      rail.replaceChildren();
      const errors = [];
      for (const answer of answersOf(level)) {
        const host = document.createElement('div');
        rail.append(host);
        const twin = new Scene(host, level, chapter);
        const error = await twin.apply(answer);
        if (error) errors.push(`answer "${answer}": ${error}`);
        twins.push(twin);
      }
      const scene = new Scene(fresh(document.getElementById('host')), level, chapter);
      window.scene = scene;
      const run = async (code) => {
        const error = await scene.apply(code);
        await settle();
        const v = judge(scene, twins);
        return { win: v.win && !error, done: v.done, total: v.total, error };
      };
      const start = await run(level.start);
      if (start.win) errors.push('the start already passes');
      for (const code of level.wrong)
        if ((await run(code)).win) errors.push(`passes but should not: ${code}`);
      for (const code of answersOf(level)) {
        const r = await run(code);
        if (!r.win) errors.push(`should pass (${r.done}/${r.total}) ${r.error}: ${code}`);
      }
      const last = await run(level.answer);
      for (const mark of judge(scene, twins).marks) mark.el.dataset.ok = '1';
      if (last.total === 0) errors.push('nothing to judge');
      return errors;
    }, id);
    if (!result) {
      tooNew.push(id);
      continue;
    }
    if (shots) {
      await page.waitForTimeout(id.startsWith('speed') ? 500 : 60);
      await page.screenshot({
        path: `${shots}/${id.replace('/', '--')}.png`,
        clip: { x: 0, y: 0, width: 600, height: 840 },
      });
    }
    problems.push(...result.map((r) => `${id}: ${r}`));
  }
  console.log(
    problems.length
      ? `✗ ${name}\n  ${problems.join('\n  ')}`
      : `✓ ${name} ${browser.version()}: ${ids.length - tooNew.length} pages proven${tooNew.length ? `, too new for this browser: ${tooNew.join(', ')}` : ''}`,
  );
  failed += problems.length;
  await browser.close();
}
server.close();
process.exit(failed ? 1 : 0);
