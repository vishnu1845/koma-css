// Serves the finished build like a static host does, with 404.html for unknown addresses.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const dist = 'dist/koma-css/browser';
// The folder the site was built for: / or /koma-css/
const base = readFileSync(join(dist, 'index.html'), 'utf8').match(/<base href="([^"]+)"/)[1];
const port = Number(process.env.PORT ?? 4300);
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};

createServer((req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://x');
  if (!pathname.startsWith(base)) {
    res.writeHead(pathname === '/' ? 302 : 404, { location: base }).end();
    return;
  }
  let file = join(dist, normalize(decodeURIComponent(pathname.slice(base.length - 1))));
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith('/')) {
      res.writeHead(301, { location: `${pathname}/` }).end();
      return;
    }
    file = join(file, 'index.html');
  }
  const found = existsSync(file);
  if (!found) file = join(dist, '404.html');
  res.writeHead(found ? 200 : 404, {
    'content-type': types[extname(file)] ?? 'application/octet-stream',
  });
  res.end(readFileSync(file));
}).listen(port, () => console.log(`http://localhost:${port}${base}`));
