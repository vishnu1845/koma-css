import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { REPO } from '@core/site';

@Component({
  selector: 'app-site-bar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <a class="logo" routerLink="/" aria-label="KOMA, home">KOMA</a>
    <nav aria-label="Main">
      <a routerLink="/codex" routerLinkActive="on">Codex</a>
      <a routerLink="/volume" routerLinkActive="on">Your volume</a>
      <a [href]="repo">GitHub</a>
    </nav>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      min-height: 60px;
      padding-inline: clamp(14px, 4vw, 48px);
      background: var(--brand);
    }
    nav {
      display: flex;
    }
    a {
      padding: 12px 14px;
      font-weight: 700;
      text-decoration: none;
    }
    nav a:hover {
      background: var(--ink);
    }
    .on {
      box-shadow: inset 0 -4px 0 var(--paper);
    }
    .logo {
      padding-left: 0;
      font: 400 24px/1 var(--display);
    }
    @media (max-width: 480px) {
      nav a {
        padding-inline: 9px;
        font-size: 15px;
      }
    }
  `,
})
export class SiteBar {
  protected readonly repo = REPO;
}
