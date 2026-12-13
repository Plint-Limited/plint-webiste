import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Tracks the pointer inside the host and writes --mx / --my for the card
 * spotlight. Pointer devices only, one update per animation frame.
 */
@Directive({
  // The spec fixes this attribute name, outside the app prefix convention.
  // eslint-disable-next-line @angular-eslint/directive-selector
  selector: '[plintSpotlight]',
})
export class SpotlightDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  private frame = 0;

  constructor() {
    afterNextRender(() => {
      if (
        typeof window === 'undefined' ||
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches
      ) {
        return;
      }

      const element = this.host.nativeElement;
      element.addEventListener('pointermove', this.onPointerMove);

      this.destroyRef.onDestroy(() => {
        element.removeEventListener('pointermove', this.onPointerMove);

        if (this.frame) {
          cancelAnimationFrame(this.frame);
        }
      });
    });
  }

  private readonly onPointerMove = (event: PointerEvent): void => {
    const element = this.host.nativeElement;
    const x = event.clientX;
    const y = event.clientY;

    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }

    this.frame = requestAnimationFrame(() => {
      const rect = element.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      element.style.setProperty('--mx', `${((x - rect.left) / rect.width) * 100}%`);
      element.style.setProperty('--my', `${((y - rect.top) / rect.height) * 100}%`);
    });
  };
}
