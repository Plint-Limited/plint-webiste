import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { contactActions } from '../../content/copy';
import { CommandPaletteService } from '../../core/command-palette.service';
import { MobileMenuService } from '../../core/mobile-menu.service';
import { siteConfig } from '../../core/site.config';

/**
 * Global WhatsApp shortcut. It steps aside while the mobile menu or the
 * command palette covers the page, and it stays out of the prerendered HTML's
 * way when JavaScript never runs.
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

  protected readonly siteConfig = siteConfig;
  protected readonly copy = contactActions;
  protected readonly hidden = computed(() => this.menu.isOpen() || this.palette.isOpen());
}
