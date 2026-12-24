import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_URL } from './site';

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  set(title: string, description: string, path: string): void {
    // The host serves every page as a folder, so its real address ends with a slash
    const url = SITE_URL + path.replace(/\/?$/, '/');
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    for (const [property, content] of [
      ['og:type', 'website'],
      ['og:site_name', 'KOMA'],
      ['og:title', title],
      ['og:description', description],
      ['og:url', url],
      ['og:image', `${SITE_URL}/share.png`],
    ])
      this.meta.updateTag({ property, content });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = url;
  }
}
