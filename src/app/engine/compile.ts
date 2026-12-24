import type { Level } from './level';

// SASS, TAILWIND AND BOOTSTRAP run in the browser. Each one loads only when a page needs it.

export async function compileScss(level: Level, code: string): Promise<string> {
  const sass = await import('sass');
  const modules = level.modules ?? {};
  const result = sass.compileString(code, {
    // Lets the player write @use 'ink' for a module that belongs to the page
    importers: [
      {
        canonicalize: (url) => (url in modules ? new URL(`koma:${url}`) : null),
        load: (url) => ({ contents: modules[url.pathname], syntax: 'scss' }),
      },
    ],
    logger: sass.Logger.silent,
  });
  return result.css;
}

const forShadowRoot = (css: string): string => css.replaceAll(':root', ':host');

// The libraries' own CSS files are copied to /lib by the build (see angular.json)
const files = new Map<string, Promise<string>>();
function libraryFile(name: string): Promise<string> {
  let file = files.get(name);
  if (!file) {
    file = fetch(new URL(`lib/${name}`, document.baseURI)).then((response) => {
      if (!response.ok)
        throw new Error('A library file could not be loaded. Check your connection.');
      return response.text();
    });
    // A failed download may be tried again
    file.catch(() => files.delete(name));
    files.set(name, file);
  }
  return file;
}

export async function compileTailwind(classes: string[], theme = ''): Promise<string> {
  const [{ compile }, themeCss, utilitiesCss] = await Promise.all([
    import('tailwindcss'),
    libraryFile('tailwind/theme.css'),
    libraryFile('tailwind/utilities.css'),
  ]);
  const { build } = await compile(`${themeCss}\n${utilitiesCss}\n${theme}`);
  return registerProperties(forShadowRoot(build(classes)));
}

// @property only works in the document, not inside a shadow root
function registerProperties(css: string): string {
  const id = 'tailwind-properties';
  const rules = css.match(/@property [^{]+\{[^}]*\}/g) ?? [];
  let style = document.getElementById(id);
  if (!style) {
    style = document.createElement('style');
    style.id = id;
    document.head.append(style);
  }
  for (const rule of rules) if (!style.textContent?.includes(rule)) style.append(rule);
  return css;
}

export const loadBootstrap = async (): Promise<string> =>
  forShadowRoot(await libraryFile('bootstrap.min.css'));

// A message a learner can act on, without the compiler's file paths
export const readableError = (error: unknown): string =>
  (error instanceof Error ? error.message : String(error))
    .replace(/^Error: /, '')
    .split('\n')[0]
    .trim();
