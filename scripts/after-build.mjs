// Runs after every build: sitemap, robots, llms.txt and the 404 page for static hosts.
import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = 'dist/koma-css/browser';
const site = readFileSync('src/app/core/site.ts', 'utf8').match(/SITE_URL = '([^']+)'/)[1];

const pages = readdirSync(dist, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith('index.html'))
  .map((file) => `/${relative('.', file).split(sep).slice(0, -1).join('/')}`)
  .filter((path) => path !== '/404')
  .sort();

writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((path) => `  <url><loc>${site}${path.replace(/\/?$/, '/')}</loc></url>`).join('\n')}\n</urlset>\n`,
);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
writeFileSync(
  join(dist, 'llms.txt'),
  `# KOMA\n\n> A manga in 60 pages that teaches CSS, Sass, Tailwind and Bootstrap. Every page arrives broken; the reader's CSS fixes it.\n\n## Codex\n\n${pages
    .filter((path) => path.startsWith('/codex/'))
    .map((path) => {
      const html = readFileSync(join(dist, path, 'index.html'), 'utf8');
      const text = (pattern) =>
        (html.match(pattern)?.[1] ?? '')
          .replaceAll('&amp;', '&')
          .replaceAll('&quot;', '"')
          .replaceAll('&lt;', '<')
          .replaceAll('&gt;', '>');
      return `- [${text(/<title>([^:|<]*(?::[^:|<]*)?)/).replace(/: what it is.*$/, '')}](${site}${path}/): ${text(/name="description" content="([^"]*)"/)}`;
    })
    .join('\n')}\n`,
);
// Cloudflare Pages and GitHub Pages show /404.html for unknown addresses
if (existsSync(join(dist, '404/index.html')))
  copyFileSync(join(dist, '404/index.html'), join(dist, '404.html'));
console.log(`✓ ${pages.length} pages in the sitemap`);
