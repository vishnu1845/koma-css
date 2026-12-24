// What the player types, and where it goes:
// rule     declarations for one selector
// select   a selector; the matched elements get inked
// sheet    a piece of a stylesheet
// scss     Sass, compiled in the browser
// classes  Tailwind or Bootstrap classes on one element
// theme    a Tailwind stylesheet with an @theme block
export type Kind = 'rule' | 'select' | 'sheet' | 'scss' | 'classes' | 'theme';
export type Library = 'tailwind' | 'bootstrap';

export interface Learn {
  // One or two sentences in simple English
  what: string;
  // A short example to copy
  code: string;
  // The mistake people make
  trap: string;
  // Path after https://developer.mozilla.org/en-US/docs/Web/, or a full URL
  docs: string;
  // Id in the web-features package, for the Baseline badge
  feature?: string;
}

export interface Level {
  slug: string;
  title: string;
  concept: string;
  // What happens in the story, then what to do
  story: string;
  task: string;
  kind: Kind;
  library?: Library;
  html: string;
  // CSS the page already has
  css: string;
  // CSS or HTML the player should see to solve it
  given?: string;
  selector?: string;
  locked?: string[];
  before?: string;
  after?: string;
  // Sass modules the player can @use
  modules?: Record<string, string>;
  start: string;
  answer: string;
  // Another answer that also works
  also?: string;
  // Tempting answers that must not pass (used by the checks)
  wrong: string[];
  // Computed properties that must match: { '.sfx': ['rotate'] }
  look?: Record<string, string[]>;
  // What must be painted on top: [selector, x 0-1, y 0-1]
  front?: [string, number, number][];
  // Hide the blue pencil when boxes don't move on this page
  noDraft?: boolean;
  hints: [string, string];
  why: string;
  learn: Learn;
}

export interface Chapter {
  slug: string;
  number: number;
  title: string;
  kanji: string;
  about: string;
  intro: string;
  paper: string;
  spot: string;
  levels: Level[];
}
