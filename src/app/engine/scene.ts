import { DEFS } from '../art/draw';
import { compileScss, compileTailwind, loadBootstrap, readableError } from './compile';
import type { Level } from './level';
import { PAGE_STYLE, PENCIL } from './page-style';

export interface Paper {
  paper: string;
  spot: string;
}

// One manga page inside a shadow root, so its CSS and the site's CSS never meet
export class Scene {
  readonly root: ShadowRoot;
  readonly page: HTMLElement;
  // Elements the player's selector matched (only for the "select" kind)
  hits: Element[] = [];

  private readonly library = document.createElement('style');
  private readonly player = document.createElement('style');
  private run = 0;

  constructor(
    host: HTMLElement,
    readonly level: Level,
    tint: Paper,
  ) {
    this.root = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    const base = document.createElement('style');
    base.textContent = PAGE_STYLE;
    const own = document.createElement('style');
    own.textContent = `.page{--paper:${tint.paper};--spot:${tint.spot}}${level.css}`;
    const defs = document.createElement('div');
    defs.innerHTML = DEFS + PENCIL;
    this.page = document.createElement('div');
    this.page.className = 'page';
    this.page.innerHTML = level.html;
    this.root.replaceChildren(base, this.library, own, this.player, defs, this.page);
  }

  // Puts the player's code on the page. Returns an error message, or '' when it worked.
  async apply(code: string): Promise<string> {
    const run = ++this.run;
    const { level } = this;
    try {
      if (level.library === 'bootstrap' && !this.library.textContent)
        this.library.textContent = await loadBootstrap();
      switch (level.kind) {
        case 'rule':
          this.applyRule(code);
          break;
        case 'select':
          this.hits = code.trim() ? [...this.page.querySelectorAll(code)] : [];
          break;
        case 'sheet':
          this.player.textContent = (level.before ?? '') + code + (level.after ?? '');
          break;
        case 'scss': {
          const css = await compileScss(level, (level.before ?? '') + code + (level.after ?? ''));
          if (run === this.run) this.player.textContent = css;
          break;
        }
        case 'classes':
        case 'theme':
          await this.applyClasses(code, run);
          break;
      }
      return '';
    } catch (error) {
      this.hits = [];
      return level.kind === 'select'
        ? 'The browser can’t read this selector yet.'
        : readableError(error);
    }
  }

  // The text goes in through the CSSOM: it can only ever be declarations of this one rule
  private applyRule(code: string): void {
    this.player.textContent = `${this.level.selector}{}`;
    // Reading a size applies the empty rule first, so animations start fresh with the new code
    void this.page.offsetWidth;
    const rule = this.player.sheet?.cssRules[0] as CSSStyleRule;
    rule.style.cssText = `${(this.level.locked ?? []).join('')}${code}`;
  }

  private async applyClasses(code: string, run: number): Promise<void> {
    const { level, page } = this;
    if (level.kind === 'classes')
      for (const el of page.querySelectorAll('[data-edit]'))
        el.setAttribute('class', `${el.getAttribute('data-edit')} ${code}`.trim());
    if (level.library !== 'tailwind') return;
    const classes = [...page.querySelectorAll('[class]')].flatMap((el) =>
      (el.getAttribute('class') ?? '').split(/\s+/),
    );
    const css = await compileTailwind(classes, level.kind === 'theme' ? code : '');
    if (run === this.run) this.library.textContent = css;
  }
}
