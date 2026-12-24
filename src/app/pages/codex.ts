import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '@core/seo';
import { SiteBar } from '@shared/site-bar';
import { CHAPTERS, PAGES } from '@volume/volume';

// Every idea of the volume on one page, for looking things up without playing
@Component({
  selector: 'app-codex',
  imports: [RouterLink, SiteBar],
  template: `
    <app-site-bar />
    <header>
      <h1>Codex</h1>
      <p>
        All {{ total }} ideas in KOMA: what it is, a short example, and the mistake people make.
      </p>
      <label for="find">Find an idea</label>
      <input
        #box
        id="find"
        type="search"
        placeholder="grid, z-index, mixin…"
        autocomplete="off"
        [value]="query()"
        (input)="query.set(box.value)"
      />
    </header>
    <main>
      @for (chapter of found(); track chapter.slug) {
        <section [style.--spot]="chapter.spot">
          <h2>{{ chapter.about }}</h2>
          <ul>
            @for (level of chapter.levels; track level.slug) {
              <li>
                <a [routerLink]="['/codex', chapter.slug, level.slug]">
                  <strong>{{ level.concept }}</strong>
                  <span>{{ level.learn.what }}</span>
                </a>
              </li>
            }
          </ul>
        </section>
      } @empty {
        <p>Nothing here with “{{ query() }}”. Try a property name, like margin.</p>
      }
    </main>
  `,
  styleUrl: './codex.scss',
})
export class Codex {
  protected readonly total = PAGES.length;
  protected readonly query = signal('');
  protected readonly found = computed(() => {
    const words = this.query().toLowerCase().split(/\s+/).filter(Boolean);
    return CHAPTERS.map((chapter) => ({
      ...chapter,
      levels: chapter.levels.filter((level) => {
        const text =
          `${chapter.about} ${level.concept} ${level.learn.what} ${level.learn.code} ${level.answer}`.toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    })).filter((chapter) => chapter.levels.length);
  });

  constructor() {
    inject(Seo).set(
      'Codex: CSS, Sass, Tailwind and Bootstrap explained | KOMA',
      '60 ideas of modern styling in simple English, each with an example, the common mistake and a page to practise on.',
      '/codex',
    );
  }
}
