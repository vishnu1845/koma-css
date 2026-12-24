import { inject, Pipe, type PipeTransform } from '@angular/core';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';

// Only for the art in this repository. Never pass anything a reader typed.
@Pipe({ name: 'html' })
export class Html implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);
  transform(markup: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(markup);
  }
}
