import type { CanMatchFn, Routes } from '@angular/router';

// Only real pages match; anything else falls through to the 404 page
const pageExists: CanMatchFn = async (_route, segments) => {
  const { findPage } = await import('@volume/volume');
  const [, chapter, level] = segments.map((s) => s.path);
  return !!findPage(chapter, level);
};

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  {
    path: 'play/:chapter/:level',
    canMatch: [pageExists],
    loadComponent: () => import('./pages/play').then((m) => m.Play),
  },
  { path: 'volume', loadComponent: () => import('./pages/reader').then((m) => m.Reader) },
  { path: 'codex', loadComponent: () => import('./pages/codex').then((m) => m.Codex) },
  {
    path: 'codex/:chapter/:level',
    canMatch: [pageExists],
    loadComponent: () => import('./pages/codex-entry').then((m) => m.CodexEntry),
  },
  { path: '404', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
  { path: '**', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
];
