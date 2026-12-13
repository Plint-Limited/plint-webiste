import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { primaryAction, primaryNav } from '../../content/copy';

@Component({
  selector: 'app-mobile-menu',
  imports: [RouterLink],
  templateUrl: './mobile-menu.html',
  styleUrl: './mobile-menu.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class MobileMenu {
  private readonly destroyRef = inject(DestroyRef);
  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');

  protected readonly navItems = primaryNav;
  protected readonly action = primaryAction;
  protected readonly open = signal(false);

  constructor() {
    afterNextRender(() => {
      const desktop = window.matchMedia('(min-width: 900px)');
      const onChange = (event: MediaQueryListEvent): void => {
        if (event.matches) {
          this.close(false);
        }
      };

      desktop.addEventListener('change', onChange);
      this.destroyRef.onDestroy(() => desktop.removeEventListener('change', onChange));
    });
  }

  protected toggle(): void {
    this.open.update((open) => !open);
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

  protected onEscape(): void {
    this.close(true);
  }
}
