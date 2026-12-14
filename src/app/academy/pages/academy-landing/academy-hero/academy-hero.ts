import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Button } from '../../../../shared/button/button';
import { LayerStack } from '../../../../shared/layer-stack/layer-stack';
import { AcademyLockup } from '../../../components/academy-lockup/academy-lockup';
import { academyHref, academySections } from '../../../academy.config';
import { academyCopy } from '../../../content/academy';
import { learningPath } from '../../../content/path';

const INITIAL_HIGHLIGHT_DELAY = 1500;
const CYCLE_DELAY = 3400;

@Component({
  selector: 'app-academy-hero',
  imports: [AcademyLockup, Button, LayerStack],
  templateUrl: './academy-hero.html',
  styleUrl: './academy-hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.hero--motion]': 'motion()',
  },
})
export class AcademyHero {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly copy = academyCopy.hero;
  protected readonly layers = learningPath;
  protected readonly waitlistHref = academyHref(academySections.waitlist);
  protected readonly categoriesHref = academyHref(academySections.categories);
  protected readonly showBadge = environment.academy.status === 'coming-soon';

  protected readonly activeIndex = signal<number | null>(null);
  protected readonly compact = signal(false);
  protected readonly motion = signal(false);
  protected readonly pointerOffset = signal(0);

  private reducedMotion = false;
  private pointerDevice = false;
  private paused = false;
  private locked = false;
  private cycleTimer: ReturnType<typeof setInterval> | null = null;
  private initialTimer: ReturnType<typeof setTimeout> | null = null;
  private frame = 0;
  private compactQuery: MediaQueryList | null = null;

  constructor() {
    afterNextRender(() => this.start());
    this.destroyRef.onDestroy(() => this.stop());
  }

  protected onInteractionStart(): void {
    this.paused = true;
  }

  protected onInteractionEnd(): void {
    this.paused = false;
  }

  protected selectLayer(index: number): void {
    this.locked = true;
    this.activeIndex.set(index);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.pointerDevice || this.reducedMotion) {
      return;
    }

    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();

    if (rect.width === 0) {
      return;
    }

    const value = Math.round(((event.clientX - rect.left) / rect.width) * 200 - 100) / 100;

    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }

    this.frame = requestAnimationFrame(() => this.pointerOffset.set(value));
  }

  protected onPointerLeave(): void {
    this.pointerOffset.set(0);
  }

  private start(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.pointerDevice = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    this.compactQuery = window.matchMedia('(max-width: 899px)');
    this.syncCompact();
    this.compactQuery.addEventListener('change', this.syncCompact);

    if (this.reducedMotion) {
      this.activeIndex.set(0);
      return;
    }

    this.motion.set(true);

    this.initialTimer = setTimeout(() => {
      if (!this.paused && !this.locked) {
        this.activeIndex.set(0);
      }

      this.startCycle();
    }, INITIAL_HIGHLIGHT_DELAY);
  }

  private startCycle(): void {
    if (this.cycleTimer) {
      return;
    }

    this.cycleTimer = setInterval(() => {
      if (this.paused || this.locked || document.hidden) {
        return;
      }

      const current = this.activeIndex();
      this.activeIndex.set(current === null ? 0 : (current + 1) % this.layers.length);
    }, CYCLE_DELAY);
  }

  private readonly syncCompact = (): void => {
    this.compact.set(this.compactQuery?.matches ?? false);
  };

  private stop(): void {
    if (this.initialTimer) {
      clearTimeout(this.initialTimer);
    }

    if (this.cycleTimer) {
      clearInterval(this.cycleTimer);
    }

    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }

    this.compactQuery?.removeEventListener('change', this.syncCompact);
  }
}
