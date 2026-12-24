import { afterNextRender, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '@core/progress';
import { Seo } from '@core/seo';
import { SiteBar } from '@shared/site-bar';
import { Stage } from '@shared/stage';
import { CHAPTERS, PAGES, type Page } from '@volume/volume';

// The finished manga: every page with the CSS the reader wrote for it
@Component({
  selector: 'app-reader',
  imports: [RouterLink, SiteBar, Stage],
  template: `
    <app-site-bar />
    <header>
      <h1>Your volume</h1>
      <p>
        @if (progress.solvedCount() === total) {
          All {{ total }} pages are inked, with your own CSS. Koma is saved. Read it once from the
          start: this time it is your work.
        } @else {
          {{ progress.solvedCount() }} of {{ total }} pages are inked. Every page you solve appears
          here with the CSS you wrote. The others are still a sketch.
        }
      </p>
    </header>
    <main>
      @for (chapter of chapters; track chapter.slug) {
        <section [style.--spot]="chapter.spot">
          <h2>{{ chapter.number }}. {{ chapter.title }}</h2>
          <div class="spread">
            @for (page of pagesOf(chapter.slug); track page.id) {
              <a
                [routerLink]="'/play/' + page.id"
                [attr.aria-label]="'Page ' + page.number + ': ' + page.level.title"
              >
                @defer (on viewport) {
                  <app-stage
                    [page]="page"
                    [code]="codeOf(page)"
                    [sketch]="!progress.solved(page.id)"
                  />
                } @placeholder {
                  <div class="blank" [style.background]="chapter.paper"></div>
                }
                <span>{{ page.number }}</span>
              </a>
            }
          </div>
        </section>
      }
    </main>
  `,
  styleUrl: './reader.scss',
})
export class Reader {
  protected readonly progress = inject(Progress);
  protected readonly chapters = CHAPTERS;
  protected readonly total = PAGES.length;

  constructor() {
    inject(Seo).set('Your volume | KOMA', 'Read the manga you inked with your own CSS.', '/volume');
    afterNextRender(() => this.progress.load());
  }

  protected pagesOf(chapter: string): Page[] {
    return PAGES.filter((page) => page.chapter.slug === chapter);
  }

  protected codeOf(page: Page): string {
    return this.progress.solved(page.id)
      ? (this.progress.of(page.id)?.code ?? page.level.answer)
      : page.level.start;
  }
}
