import { ChangeDetectionStrategy, Component, DestroyRef, inject, PLATFORM_ID } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { skipLinkLabel } from './content/copy';
import { MotionService } from './core/motion.service';
import { SeoService } from './core/seo.service';
import { CommandPalette } from './layout/command-palette/command-palette';
import { SiteFooter } from './layout/site-footer/site-footer';
import { SiteHeader } from './layout/site-header/site-header';
import { WhatsappFab } from './shared/whatsapp-fab/whatsapp-fab';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, CommandPalette, SiteFooter, WhatsappFab],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private readonly motion = inject(MotionService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly skipLinkLabel = skipLinkLabel;

  constructor() {
    inject(SeoService).init();

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        const fragment = this.router.parseUrl(this.router.url).fragment;
        requestAnimationFrame(() => this.scrollTo(fragment));
      });
  }

  private scrollTo(fragment: string | null): void {
    const header = document.querySelector<HTMLElement>('app-site-header');
    const offset = header?.getBoundingClientRect().height ?? 0;

    if (fragment) {
      const target = document.getElementById(fragment);

      if (target) {
        this.motion.scrollTo(target, offset);
        return;
      }
    }

    this.motion.scrollTo(0);
  }
}
