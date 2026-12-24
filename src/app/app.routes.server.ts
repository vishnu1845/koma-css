import { RenderMode, type ServerRoute } from '@angular/ssr';

// Every page of the volume becomes its own HTML file
const everyPage = async (): Promise<Record<string, string>[]> => {
  const { PAGES } = await import('@volume/volume');
  return PAGES.map(({ chapter, level }) => ({ chapter: chapter.slug, level: level.slug }));
};
const paged = (path: string): ServerRoute => ({
  path,
  renderMode: RenderMode.Prerender,
  getPrerenderParams: everyPage,
});

export const serverRoutes: ServerRoute[] = [
  paged('play/:chapter/:level'),
  paged('codex/:chapter/:level'),
  { path: '**', renderMode: RenderMode.Prerender },
];
