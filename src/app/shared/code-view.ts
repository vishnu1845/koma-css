import { Component, computed, input } from '@angular/core';
import { highlight } from '@core/highlight';

@Component({
  selector: 'app-code-view',
  template: `<pre><code>@for (token of tokens(); track $index) {<span [class]="token.kind">{{ token.text }}</span>}</code></pre>`,
  styleUrl: './code-colors.scss',
  styles: `
    :host {
      display: block;
    }
    pre {
      overflow-x: auto;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
  `,
})
export class CodeView {
  readonly code = input.required<string>();
  protected readonly tokens = computed(() => highlight(this.code()));
}
