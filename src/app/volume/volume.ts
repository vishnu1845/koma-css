import type { Chapter, Level } from '../engine/level';
import { blank } from './01-blank';
import { names } from './02-names';
import { court } from './03-court';
import { blade } from './04-blade';
import { panels } from './05-panels';
import { breakFrame } from './06-frame';
import { ink } from './07-ink';
import { speed } from './08-speed';
import { screens } from './09-screens';
import { forge } from './10-forge';
import { hand } from './11-hand';
import { guild } from './12-guild';

export const CHAPTERS: Chapter[] = [
  blank,
  names,
  court,
  blade,
  panels,
  breakFrame,
  ink,
  speed,
  screens,
  forge,
  hand,
  guild,
];

export interface Page {
  chapter: Chapter;
  level: Level;
  // Position in the whole volume, starting at 1
  number: number;
  id: string;
}

export const PAGES: Page[] = CHAPTERS.flatMap((chapter) =>
  chapter.levels.map((level) => ({ chapter, level })),
).map((page, i) => ({ ...page, number: i + 1, id: `${page.chapter.slug}/${page.level.slug}` }));

export const findPage = (chapter: string, level: string): Page | undefined =>
  PAGES.find((page) => page.id === `${chapter}/${level}`);
