import { computed, Injectable, signal } from '@angular/core';

export interface Saved {
  code: string;
  solved: boolean;
  // Opened the answer before solving
  helped: boolean;
}

const KEY = 'koma-progress';

// PROGRESS lives in this browser only. There is no account and no server.
@Injectable({ providedIn: 'root' })
export class Progress {
  private readonly pages = signal<Record<string, Saved>>({});
  readonly solvedCount = computed(
    () => Object.values(this.pages()).filter((page) => page.solved).length,
  );

  // Called once in the browser. The prerendered HTML always shows an empty volume.
  load(): void {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
      if (saved && typeof saved === 'object') this.pages.set(saved as Record<string, Saved>);
    } catch {
      // Storage can be blocked or broken. The game works without it.
    }
  }

  of(id: string): Saved | undefined {
    return this.pages()[id];
  }

  solved(id: string): boolean {
    return !!this.pages()[id]?.solved;
  }

  save(id: string, change: Partial<Saved>): void {
    this.pages.update((pages) => ({
      ...pages,
      [id]: { ...(pages[id] ?? { code: '', solved: false, helped: false }), ...change },
    }));
    try {
      localStorage.setItem(KEY, JSON.stringify(this.pages()));
    } catch {
      // Nothing to do: the progress stays for this visit
    }
  }
}
