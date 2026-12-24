import { FACTS } from './facts';
import { CHAPTERS, PAGES } from './volume';

describe('the volume', () => {
  it('has 12 chapters with 5 pages each', () => {
    expect(CHAPTERS.map((chapter) => chapter.number)).toEqual(
      [...Array(12).keys()].map((i) => i + 1),
    );
    for (const chapter of CHAPTERS) expect(chapter.levels.length).toBe(5);
  });

  it('gives every page its own address and its own idea', () => {
    expect(new Set(PAGES.map((page) => page.id)).size).toBe(60);
    expect(new Set(PAGES.map((page) => page.level.concept)).size).toBe(60);
  });

  it('has facts for every page', () => {
    for (const page of PAGES) expect(FACTS[page.id]?.docs, page.id).toMatch(/^https:\/\//);
  });

  it('never starts with the answer, and always has tempting wrong answers to check', () => {
    for (const { id, level } of PAGES) {
      expect(level.start, id).not.toBe(level.answer);
      expect(level.wrong.length, id).toBeGreaterThanOrEqual(3);
    }
  });
});
