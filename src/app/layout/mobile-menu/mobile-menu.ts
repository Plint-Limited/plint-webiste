import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ScrollSpyService, navItems } from '../../core/scroll-spy.service';

@Component({
  selector: 'app-mobile-menu',
  templateUrl: './mobile-menu.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(keydown)': 'onKeydown($event)',
  },
})
export class MobileMenu {
  private readonly scrollSpy = inject(ScrollSpyService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly navItems = navItems;
  protected readonly activeSection = this.scrollSpy.activeSection;
  protected readonly open = signal(false);

  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly menuPanel = viewChild<ElementRef<HTMLElement>>('menuPanel');

  constructor() {
    afterRenderEffect(() => {
      if (this.open()) {
        this.menuPanel()?.nativeElement.querySelector<HTMLAnchorElement>('a')?.focus();
      }
    });

    afterNextRender(() => {
      const desktop = window.matchMedia('(min-width: 48rem)');
      const onBreakpointChange = (event: MediaQueryListEvent) => {
        if (event.matches) {
          this.close(false);
        }
      };

      desktop.addEventListener('change', onBreakpointChange);
      this.destroyRef.onDestroy(() => desktop.removeEventListener('change', onBreakpointChange));
    });
  }

  protected toggle(): void {
    if (this.open()) {
      this.close(true);
      return;
    }

    this.open.set(true);
  }

  protected close(restoreFocus: boolean): void {
    if (!this.open()) {
      return;
    }

    this.open.set(false);

    if (restoreFocus) {
      this.menuButton().nativeElement.focus();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.open()) {
      event.preventDefault();
      this.close(true);
    }
  }
}
