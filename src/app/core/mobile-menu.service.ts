import { Injectable, signal } from '@angular/core';

/**
 * Shares the mobile menu open state with the app shell so global controls can
 * step out of the way while the menu covers the page.
 */
@Injectable({ providedIn: 'root' })
export class MobileMenuService {
  private readonly openState = signal(false);

  readonly isOpen = this.openState.asReadonly();

  toggle(): void {
    this.openState.update((open) => !open);
  }

  close(): void {
    this.openState.set(false);
  }
}
