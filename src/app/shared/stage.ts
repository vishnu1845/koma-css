import {
  afterRenderEffect,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { answersOf, judge, type Mark, type Verdict } from '@engine/judge';
import { PAGE_HEIGHT, PAGE_WIDTH } from '@engine/page-style';
import { Scene } from '@engine/scene';
import type { Page } from '@volume/volume';

export interface Outcome {
  verdict: Verdict;
  error: string;
  // Selector pages: matched elements that should not match
  extra: number;
}

const round = (value: number): number => Math.round(value);

// Shows one manga page and, when it is played, compares it with its hidden twins
@Component({
  selector: 'app-stage',
  template: `
    <div class="fit" #fit>
      <div class="sheet" #sheet [style.scale]="scale()"></div>
      @if (drafts().length) {
        <svg class="pencil" [attr.viewBox]="'0 0 ' + width + ' ' + height" aria-hidden="true">
          @for (d of drafts(); track $index) {
            <path
              [attr.d]="
                'M' +
                (d.x - 9) +
                ' ' +
                d.y +
                'H' +
                (d.x + d.w + 9) +
                'M' +
                (d.x - 9) +
                ' ' +
                (d.y + d.h) +
                'H' +
                (d.x + d.w + 9) +
                'M' +
                d.x +
                ' ' +
                (d.y - 9) +
                'V' +
                (d.y + d.h + 9) +
                'M' +
                (d.x + d.w) +
                ' ' +
                (d.y - 9) +
                'V' +
                (d.y + d.h + 9)
              "
            />
            @if (d.w > 90 && d.h > 34) {
              <g [attr.transform]="'translate(' + (d.x + d.w / 2) + ' ' + (d.y + d.h / 2) + ')'">
                <rect x="-54" y="-15" width="108" height="30" />
                <text text-anchor="middle" y="6">{{ d.label }}</text>
              </g>
            }
          }
        </svg>
      }
    </div>
    <div class="twins" #twins aria-hidden="true" inert></div>
  `,
  styleUrl: './stage.scss',
})
export class Stage {
  readonly page = input.required<Page>();
  readonly code = input.required<string>();
  // false: only show the page, don't judge it
  readonly playing = input(false);
  // Show everything as a blue sketch
  readonly sketch = input(false);
  readonly judged = output<Outcome>();

  protected readonly width = PAGE_WIDTH;
  protected readonly height = PAGE_HEIGHT;
  protected readonly scale = signal(1);
  private readonly marks = signal<Mark[]>([]);
  protected readonly drafts = computed(() =>
    this.marks()
      .filter((mark) => !mark.ok && mark.draft.w > 1)
      .map(({ draft }) => ({ ...draft, label: `${round(draft.w)} × ${round(draft.h)}` })),
  );

  private readonly fit = viewChild.required<ElementRef<HTMLElement>>('fit');
  private readonly sheet = viewChild.required<ElementRef<HTMLElement>>('sheet');
  private readonly rail = viewChild.required<ElementRef<HTMLElement>>('twins');
  private scene?: Scene;
  private twins: Scene[] = [];
  private ready: Promise<unknown> = Promise.resolve();
  private turn = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    // A new page: build it, and its twins with the right answers
    afterRenderEffect(() => {
      const { level, chapter } = this.page();
      const playing = this.playing();
      this.scene = new Scene(this.sheet().nativeElement, level, chapter);
      this.scene.page.classList.toggle('sketch', this.sketch());
      const rail = this.rail().nativeElement;
      rail.replaceChildren();
      this.twins = [];
      this.marks.set([]);
      if (!playing) return;
      this.ready = Promise.all(
        answersOf(level).map((answer) => {
          const host = document.createElement('div');
          rail.append(host);
          const twin = new Scene(host, level, chapter);
          this.twins.push(twin);
          return twin.apply(answer);
        }),
      );
    });

    // New code: put it on the page, then judge the result
    afterRenderEffect(() => {
      this.page();
      const code = this.code();
      void this.update(code);
    });

    afterRenderEffect((onCleanup) => {
      const observer = new ResizeObserver(([entry]) =>
        this.scale.set(entry.contentRect.width / PAGE_WIDTH),
      );
      observer.observe(this.fit().nativeElement);
      onCleanup(() => observer.disconnect());
    });

    // Elements that switch between two states, for the page about transitions
    afterRenderEffect((onCleanup) => {
      if (!this.page().level.html.includes('data-toggle')) return;
      const timer = setInterval(() => {
        for (const el of this.scene?.page.querySelectorAll<HTMLElement>('[data-toggle]') ?? [])
          el.classList.toggle(el.dataset['toggle'] ?? '');
      }, 1100);
      onCleanup(() => clearInterval(timer));
    });

    destroyRef.onDestroy(() => this.turn++);
  }

  private async update(code: string): Promise<void> {
    const turn = ++this.turn;
    const { scene } = this;
    if (!scene) return;
    const [error] = await Promise.all([scene.apply(code), this.ready]);
    await document.fonts.ready;
    if (turn === this.turn && this.playing()) this.judge(scene, error, turn);
  }

  private judge(scene: Scene, error: string, turn: number): void {
    const verdict = judge(scene, this.twins);
    const { level } = this.page();
    if (level.kind === 'select') {
      for (const mark of verdict.marks) mark.el.dataset['ok'] = mark.ok ? '1' : '0';
    } else {
      // With one mark on a page that doesn't move, the sketch would only hide the picture
      for (const mark of verdict.marks)
        if (level.noDraft) delete mark.el.dataset['ok'];
        else mark.el.dataset['ok'] = mark.ok ? '1' : '0';
      this.marks.set(level.noDraft ? [] : verdict.marks);
    }
    const extra = verdict.marks.filter((mark) => mark.el.dataset['hit'] === 'bad').length;
    const win = verdict.win && !error;
    this.judged.emit({ verdict: { ...verdict, win }, error, extra });
    // What is on top can't be seen while the page turns or scrolls away, so look again
    if (level.front && !win)
      setTimeout(() => turn === this.turn && this.judge(scene, error, turn), 400);
  }
}
