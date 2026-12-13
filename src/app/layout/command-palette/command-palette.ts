import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
} from '@angular/core';
import { CommandPaletteService } from '../../core/command-palette.service';
import { PaletteDialog } from './palette-dialog';

/**
 * Keeps the shortcut and open state out of the first bundle. The dialog itself
 * loads when the search control opens it, and it sits at the app root so the
 * sticky header cannot clip its fixed overlay.
 */
@Component({
  selector: 'app-command-palette',
  imports: [PaletteDialog],
  template: `
    @defer (when isOpen()) {
      <app-palette-dialog />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommandPalette {
  private readonly destroyRef = inject(DestroyRef);
  private readonly palette = inject(CommandPaletteService);
  private desktopQuery: MediaQueryList | null = null;

  protected readonly isOpen = this.palette.isOpen;

  constructor() {
    afterNextRender(() => {
      this.desktopQuery = window.matchMedia('(min-width: 900px)');
      window.addEventListener('keydown', this.onKeydown);
    });

    this.destroyRef.onDestroy(() => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', this.onKeydown);
      }
    });
  }

  private readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      !(event.ctrlKey || event.metaKey) ||
      event.altKey ||
      event.repeat ||
      event.key.toLocaleLowerCase('en') !== 'k' ||
      !this.desktopQuery?.matches
    ) {
      return;
    }

    event.preventDefault();

    if (this.palette.isOpen()) {
      this.palette.close();
    } else {
      this.palette.open();
    }
  };
}
