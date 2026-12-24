import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '@core/seo';
import { CodeView } from '@shared/code-view';
import { SiteBar } from '@shared/site-bar';
import { Stage } from '@shared/stage';
import { FACTS } from '@volume/facts';
import { findPage, PAGES } from '@volume/volume';

@Component({
  selector: 'app-codex-entry',
  imports: [CodeView, RouterLink, SiteBar, Stage],
  template: `
    <app-site-bar />
    <main [style.--spot]="page().chapter.spot">
      <article>
        <p class="crumb">
          <a routerLink="/codex">Codex</a>, chapter {{ page().chapter.number }}:
          {{ page().chapter.about }}
        </p>
        <h1>{{ page().level.concept }}</h1>
        <p class="what">{{ page().level.learn.what }}</p>
        <app-code-view class="code" [code]="page().level.learn.code" />

        <h2>The mistake people make</h2>
        <p>{{ page().level.learn.trap }}</p>

        <h2>What happens on the page</h2>
        <p>{{ page().level.why }}</p>
        <app-code-view class="code" [code]="page().level.answer" />

        @if (support(); as text) {
          <h2>Browser support</h2>
          <p>{{ text }}</p>
        }
        <p class="actions">
          <a class="btn main" [routerLink]="'/play/' + page().id">Play this page</a>
          <a class="btn" [href]="fact().docs">Read the docs</a>
        </p>
        <nav aria-label="Other ideas">
          @if (previous(); as other) {
            <a [routerLink]="'/codex/' + other.id">Back: {{ other.level.concept }}</a>
          }
          @if (following(); as other) {
            <a [routerLink]="'/codex/' + other.id">Next: {{ other.level.concept }}</a>
          }
        </nav>
      </article>
      <aside>
        <app-stage [page]="page()" [code]="page().level.answer" />
      </aside>
    </main>
  `,
  styleUrl: './codex-entry.scss',
})
export class CodexEntry {
  readonly chapter = input.required<string>();
  readonly level = input.required<string>();
  protected readonly page = computed(() => findPage(this.chapter(), this.level()) ?? PAGES[0]);
  protected readonly fact = computed(() => FACTS[this.page().id]);
  protected readonly previous = computed(() => PAGES[this.page().number - 2]);
  protected readonly following = computed(() => PAGES[this.page().number]);

  protected readonly support = computed(() => {
    const { baseline, since } = this.fact();
    if (!baseline) return '';
    const date = since
      ? new Date(since).toLocaleDateString('en-GB', {
          month: 'long',
          year: 'numeric',
          timeZone: 'UTC',
        })
      : '';
    if (baseline === 'widely')
      return `Safe to use. It has worked in all major browsers since ${date}.`;
    if (baseline === 'newly')
      return `New. It works in the latest version of all major browsers since ${date}, but older versions don’t have it. Check it with @supports.`;
    return 'Not in all browsers yet. Use it as an extra, with a fallback.';
  });

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const { level, chapter } = this.page();
      seo.set(
        `${level.concept}: what it is and how to use it | KOMA`,
        level.learn.what,
        `/codex/${chapter.slug}/${level.slug}`,
      );
    });
  }
}
