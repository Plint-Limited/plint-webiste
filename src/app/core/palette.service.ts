import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type PaletteToken =
  | 'navy'
  | 'panel'
  | 'panel-2'
  | 'line'
  | 'text'
  | 'muted'
  | 'gold'
  | 'gold-hi'
  | 'slab-t'
  | 'slab-l'
  | 'slab-r'
  | 'slab-gold-l'
  | 'slab-gold-r';

/**
 * Reads the design tokens from CSS so SVG and canvas work never repeats a
 * colour. Returns an empty string on the server, where there is no palette.
 */
@Injectable({ providedIn: 'root' })
export class PaletteService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly values = new Map<PaletteToken, string>();

  get(token: PaletteToken): string {
    const cached = this.values.get(token);

    if (cached !== undefined) {
      return cached;
    }

    if (!isPlatformBrowser(this.platformId)) {
      return '';
    }

    const value = getComputedStyle(document.documentElement)
      .getPropertyValue(`--color-${token}`)
      .trim();

    this.values.set(token, value);

    return value;
  }
}
