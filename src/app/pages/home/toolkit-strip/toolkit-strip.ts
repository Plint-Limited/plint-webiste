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
import { toolkit } from '../../../content/toolkit';

/**
 * The toolkit band. The marquee only runs when the row is wider than the
 * viewport, so a wide screen keeps the static prototype row.
 */
@Component({
  selector: 'app-toolkit-strip',
  templateUrl: './toolkit-strip.html',
  styleUrl: './toolkit-strip.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToolkitStrip {
  private readonly destroyRef = inject(DestroyRef);
  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

  protected readonly toolkit = toolkit;
  protected readonly scrolling = signal(false);

  private observer: ResizeObserver | null = null;
  private frame = 0;

  constructor() {
    afterNextRender(() => this.measure());

    this.destroyRef.onDestroy(() => {
      this.observer?.disconnect();

      if (this.frame) {
        cancelAnimationFrame(this.frame);
      }
    });
  }

  private measure(): void {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const viewportElement = this.viewport().nativeElement;
    const listElement = this.list().nativeElement;

    const update = (): void => {
      const style = getComputedStyle(listElement);
      const gap = Number.parseFloat(style.columnGap) || 0;
      const padding =
        (Number.parseFloat(style.paddingLeft) || 0) + (Number.parseFloat(style.paddingRight) || 0);
      const items = Array.from(listElement.children) as HTMLElement[];
      const content =
        items.reduce((total, item) => total + item.offsetWidth, 0) +
        gap * Math.max(items.length - 1, 0);

      this.scrolling.set(content + padding > viewportElement.clientWidth);
    };

    const schedule = (): void => {
      if (this.frame) {
        cancelAnimationFrame(this.frame);
      }

      this.frame = requestAnimationFrame(update);
    };

    this.observer = new ResizeObserver(schedule);
    this.observer.observe(viewportElement);
    this.observer.observe(listElement);
    update();

    void document.fonts.ready.then(() => {
      if (this.observer) {
        update();
      }
    });
  }
}
