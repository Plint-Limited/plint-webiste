import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { contactActions } from '../../content/copy';
import { CommandPaletteService } from '../../core/command-palette.service';
import { MobileMenuService } from '../../core/mobile-menu.service';
import { siteConfig } from '../../core/site.config';

/**
 * Global WhatsApp shortcut. It steps aside while the mobile menu or the
 * command palette covers the page, and while a region marked
 * [data-fab-avoid] is on screen, so it never sits over that content. It stays
 * out of the prerendered HTML's way when JavaScript never runs.
 */
@Component({
  selector: 'app-whatsapp-fab',
  templateUrl: './whatsapp-fab.html',
  styleUrl: './whatsapp-fab.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-hidden]': 'hidden()',
  },
})
export class WhatsappFab {
  private readonly menu = inject(MobileMenuService);
  private readonly palette = inject(CommandPaletteService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly siteConfig = siteConfig;
  protected readonly copy = contactActions;

  private readonly yielded = signal(false);
  private observer: IntersectionObserver | null = null;
  private readonly observed = new Set<Element>();
  private readonly intersecting = new Set<Element>();

  protected readonly hidden = computed(
    () => this.menu.isOpen() || this.palette.isOpen() || this.yielded(),
  );

  constructor() {
    afterNextRender(() => {
      if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
        return;
      }

      this.observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.intersecting.add(entry.target);
          } else {
            this.intersecting.delete(entry.target);
          }
        }

        this.yielded.set(this.intersecting.size > 0);
      });

      this.scan();

      this.router.events
        .pipe(
          filter((event): event is NavigationEnd => event instanceof NavigationEnd),
          takeUntilDestroyed(this.destroyRef),
        )
        .subscribe(() => requestAnimationFrame(() => this.scan()));
    });

    this.destroyRef.onDestroy(() => this.observer?.disconnect());
  }

  /** Picks up regions on the current page and forgets ones that left the DOM. */
  private scan(): void {
    if (!this.observer) {
      return;
    }

    for (const element of [...this.observed]) {
      if (!element.isConnected) {
        this.observer.unobserve(element);
        this.observed.delete(element);
        this.intersecting.delete(element);
      }
    }

    for (const element of document.querySelectorAll('[data-fab-avoid]')) {
      if (!this.observed.has(element)) {
        this.observed.add(element);
        this.observer.observe(element);
      }
    }

    this.yielded.set(this.intersecting.size > 0);
  }
}
