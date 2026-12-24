import {
  afterNextRender,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { focusLines } from '@art/draw';
import { lintDeclarations } from '@core/lint';
import { Progress } from '@core/progress';
import { Seo } from '@core/seo';
import { isSupported } from '@core/support';
import { CodeField } from '@shared/code-field';
import { CodeView } from '@shared/code-view';
import { Html } from '@shared/html';
import { Stage, type Outcome } from '@shared/stage';
import { CHAPTERS, findPage, type Page, PAGES } from '@volume/volume';

const WHERE: Record<Page['level']['kind'], string> = {
  rule: 'Your CSS',
  sheet: 'Your CSS',
  select: 'Your selector',
  scss: 'Your Sass',
  classes: 'Your classes',
  theme: 'Your Tailwind theme',
};

@Component({
  selector: 'app-play',
  imports: [CodeField, CodeView, Html, RouterLink, Stage],
  templateUrl: './play.html',
  styleUrl: './play.scss',
  host: {
    '[style.--spot]': 'page().chapter.spot',
    '[style.--paper]': 'page().chapter.paper',
    '(window:keydown.control.enter)': 'next()',
    '(window:keydown.meta.enter)': 'next()',
  },
})
export class Play {
  readonly chapter = input.required<string>();
  readonly level = input.required<string>();

  protected readonly progress = inject(Progress);
  private readonly router = inject(Router);
  private readonly field = viewChild(CodeField);

  protected readonly page = computed(() => findPage(this.chapter(), this.level()) ?? PAGES[0]);
  protected readonly total = PAGES.length;
  protected readonly chapters = CHAPTERS;
  protected readonly following = computed<Page | undefined>(() => PAGES[this.page().number]);
  protected readonly previous = computed<Page | undefined>(() => PAGES[this.page().number - 2]);
  protected readonly where = computed(() => WHERE[this.page().level.kind]);
  protected readonly burst = focusLines(300, 420, 210, 760, 130, 7, 1);

  private readonly loaded = signal(false);
  // What the reader typed last time, or the start of this page
  protected readonly code = linkedSignal({
    source: () => ({ page: this.page(), loaded: this.loaded() }),
    computation: ({ page }) => untracked(() => this.progress.of(page.id)?.code) || page.level.start,
  });
  // 0 to 2 hints, 3 is the answer
  protected readonly help = linkedSignal({ source: this.page, computation: () => 0 });
  private readonly outcome = linkedSignal<Page, Outcome | undefined>({
    source: this.page,
    computation: () => undefined,
  });
  // True after the reader typed something on this page
  private readonly touched = linkedSignal({ source: this.page, computation: () => false });
  // Only asked in the browser, once the reader's progress is loaded
  protected readonly tooOld = computed(() => this.loaded() && !isSupported(this.page().level));
  protected readonly won = computed(() => !this.tooOld() && !!this.outcome()?.verdict.win);
  protected readonly flash = signal(false);
  protected readonly showIndex = signal(false);

  protected readonly status = computed(() => {
    const outcome = this.outcome();
    const { level } = this.page();
    if (this.tooOld())
      return 'Your browser doesn’t know this feature yet. Update it to play this page, or go on to the next one.';
    if (!outcome) return '';
    const { done, total, win } = outcome.verdict;
    if (win) return 'The page is inked.';
    if (level.kind === 'select') {
      const missing = total - done - outcome.extra;
      return [
        `${done} of ${done + missing} found`,
        outcome.extra ? `${outcome.extra} too many` : '',
      ]
        .filter(Boolean)
        .join(', ');
    }
    if (level.noDraft || total === 1) return 'Not yet.';
    return `${done} of ${total} boxes are on the blue lines`;
  });

  protected readonly message = computed(() => {
    const { level } = this.page();
    if (!this.touched() || this.won()) return '';
    if (this.outcome()?.error) return this.outcome()?.error ?? '';
    return level.kind === 'rule'
      ? lintDeclarations(this.code(), (property, value) => CSS.supports(property, value))
      : '';
  });

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const { level, chapter, number } = this.page();
      seo.set(
        `${level.title}: ${level.concept} | KOMA`,
        `Page ${number} of KOMA, the CSS manga you play. ${chapter.about}: ${level.concept}. ${level.learn.what}`,
        `/play/${chapter.slug}/${level.slug}`,
      );
    });

    afterNextRender(() => {
      this.progress.load();
      this.loaded.set(true);
    });
  }

  protected type(code: string): void {
    this.code.set(code);
    this.touched.set(true);
    this.progress.save(this.page().id, { code });
  }

  protected judged(outcome: Outcome): void {
    const before = this.won();
    this.outcome.set(outcome);
    if (!outcome.verdict.win || before || this.tooOld()) return;
    const { id } = this.page();
    const first = !this.progress.solved(id);
    if (first || this.touched()) this.progress.save(id, { solved: true, code: this.code() });
    if (!this.touched()) return;
    this.flash.set(true);
    setTimeout(() => this.flash.set(false), 520);
  }

  protected hint(): void {
    this.help.update((step) => step + 1);
    if (this.help() === 3 && !this.won()) this.progress.save(this.page().id, { helped: true });
  }

  protected restart(): void {
    this.type(this.page().level.start);
    this.touched.set(false);
    this.field()?.focus();
  }

  protected next(): void {
    const page = this.following();
    if (!this.won() && !this.tooOld()) return;
    void this.router.navigateByUrl(page ? `/play/${page.id}` : '/volume');
  }
}
