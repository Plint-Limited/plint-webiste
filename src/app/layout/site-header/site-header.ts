import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { commandPaletteCopy } from '../../content/command-palette';
import { primaryAction, primaryNav } from '../../content/copy';
import { CommandPaletteService } from '../../core/command-palette.service';
import { Button } from '../../shared/button/button';
import { PlintMark } from '../../shared/plint-mark/plint-mark';
import { MobileMenu } from '../mobile-menu/mobile-menu';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, PlintMark, Button, MobileMenu],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader {
  private readonly destroyRef = inject(DestroyRef);
  private readonly commandPalette = inject(CommandPaletteService);

  protected readonly navItems = primaryNav;
  protected readonly action = primaryAction;
  protected readonly searchLabel = commandPaletteCopy.triggerLabel;
  protected readonly searchAriaLabel = commandPaletteCopy.triggerAriaLabel;
  protected readonly searchOpen = this.commandPalette.isOpen;
  protected readonly scrolled = signal(false);

  protected openSearch(): void {
    this.commandPalette.open();
  }

  constructor() {
    afterNextRender(() => {
      const onScroll = (): void => this.scrolled.set(window.scrollY > 8);

      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }
}
