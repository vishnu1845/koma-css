import { Component, computed, ElementRef, input, model, viewChild } from '@angular/core';
import { highlight } from '@core/highlight';

// An editor made of two layers: a normal <textarea> to type in, and coloured text behind it.
// It is light, works with every phone keyboard, and screen readers know what it is.
@Component({
  selector: 'app-code-field',
  template: `
    <pre
      aria-hidden="true"
    ><code>@for (token of tokens(); track $index) {<span [class]="token.kind">{{ token.text }}</span>}&#8203;</code></pre>
    <textarea
      #area
      [value]="code()"
      (input)="code.set(area.value)"
      (keydown.tab)="indent($event)"
      [attr.aria-label]="label()"
      rows="1"
      spellcheck="false"
      autocapitalize="off"
      autocomplete="off"
      autocorrect="off"
    ></textarea>
  `,
  styleUrls: ['./code-colors.scss', './code-field.scss'],
})
export class CodeField {
  readonly code = model.required<string>();
  readonly label = input('Your CSS');
  protected readonly tokens = computed(() => highlight(this.code()));
  private readonly area = viewChild.required<ElementRef<HTMLTextAreaElement>>('area');

  focus(): void {
    const area = this.area().nativeElement;
    area.focus({ preventScroll: true });
    // Into the empty line between two braces, if there is one
    const gap = area.value.search(/\n {2}\n/);
    const at = gap < 0 ? area.value.length : gap + 3;
    area.setSelectionRange(at, at);
  }

  // Tab types two spaces only when there is code around it, so keyboard users can still leave
  protected indent(event: Event): void {
    const area = this.area().nativeElement;
    if (!area.value.includes('\n')) return;
    event.preventDefault();
    area.setRangeText('  ', area.selectionStart, area.selectionEnd, 'end');
    this.code.set(area.value);
  }
}
