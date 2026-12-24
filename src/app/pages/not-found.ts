import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEFS } from '@art/draw';
import { hakushiMask } from '@art/people';
import { Seo } from '@core/seo';
import { Html } from '@shared/html';

@Component({
  selector: 'app-not-found',
  imports: [Html, RouterLink],
  template: `
    <div [innerHTML]="defs | html"></div>
    <div class="mask" [innerHTML]="mask | html"></div>
    <main>
      <h1>This page is blank</h1>
      <p>Hakushi was here first. There is nothing at this address.</p>
      <a class="btn main" routerLink="/">Back to the city</a>
    </main>
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 520px) minmax(0, 480px);
      justify-content: center;
      align-items: center;
      gap: 40px;
      min-height: 100dvh;
      padding: 30px;
    }
    .mask {
      aspect-ratio: 1;
    }
    h1 {
      font-size: clamp(34px, 5vw, 64px);
    }
    p {
      margin: 16px 0 26px;
    }
    @media (max-width: 760px) {
      :host {
        grid-template-columns: minmax(0, 360px);
      }
    }
  `,
})
export class NotFound {
  protected readonly defs = DEFS;
  protected readonly mask = hakushiMask;

  constructor() {
    inject(Seo).set('This page is blank | KOMA', 'There is nothing at this address.', '/404');
  }
}
