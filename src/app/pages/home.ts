import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEFS, skyline } from '@art/draw';
import { hakushiMask, slash, sumiBack, sumiEyes, sumiFace, sumiRoof, waku } from '@art/people';
import { alley, cityBlank, duel, gate, nib, train } from '@art/places';
import { Progress } from '@core/progress';
import { Seo } from '@core/seo';
import { REPO } from '@core/site';
import { Html } from '@shared/html';
import { Stage } from '@shared/stage';
import { CHAPTERS, findPage, PAGES } from '@volume/volume';

const COVERS: Record<string, string> = {
  blank: cityBlank,
  names: hakushiMask,
  court: duel,
  blade: slash,
  panels: waku,
  frame: sumiRoof,
  ink: sumiEyes,
  speed: train,
  screens: alley,
  forge: nib,
  hand: sumiFace,
  guild: gate,
};

@Component({
  selector: 'app-home',
  imports: [Html, RouterLink, Stage],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly progress = inject(Progress);
  protected readonly repo = REPO;
  protected readonly total = PAGES.length;
  protected readonly defs = DEFS;
  protected readonly chapters = CHAPTERS.map((chapter) => ({
    ...chapter,
    cover: COVERS[chapter.slug],
    ids: chapter.levels.map((level) => `${chapter.slug}/${level.slug}`),
  }));
  protected readonly cover = `<svg class="scene" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><circle cx="1086" cy="420" r="306" fill="var(--paper)"/>${skyline(1440, 860, 60, 270, 404, 'var(--ink)', '#b48be0', 0.24)}<path d="M560 900L760 772 1440 836V900Z" fill="var(--ink)"/><path d="M566 898L760 775 1440 839" fill="none" stroke="#b48be0" stroke-width="2.5"/><g transform="translate(1086 806) scale(2.05)">${sumiBack('#b48be0')}</g></svg>`;

  // The first page that is not solved yet
  protected readonly current = computed(
    () => PAGES.find((page) => !this.progress.solved(page.id)) ?? PAGES[0],
  );
  protected readonly started = computed(() => this.progress.solvedCount() > 0);

  // A page that solves itself, to show how the game works
  protected readonly demo = findPage('panels', 'areas') ?? PAGES[0];
  protected readonly typed = signal(this.demo.level.start);
  protected readonly inked = signal(false);

  constructor() {
    inject(Seo).set(
      'KOMA: the CSS manga you play',
      'A manga in 60 pages. Every page arrives broken, and your CSS inks it. Learn CSS, Sass, Tailwind and Bootstrap by playing. Free and open source.',
      '/',
    );
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.progress.load();
      const { answer, start } = this.demo.level;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.typed.set(answer);
        return;
      }
      // Types the answer, waits, and starts again
      let at = start.length - 1;
      const timer = setInterval(() => {
        at++;
        if (at <= answer.length) this.typed.set(answer.slice(0, at));
        else if (at > answer.length + 75) {
          at = start.length - 1;
          this.typed.set(start);
        }
      }, 85);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  protected solvedIn(ids: string[]): number {
    return ids.filter((id) => this.progress.solved(id)).length;
  }
}
