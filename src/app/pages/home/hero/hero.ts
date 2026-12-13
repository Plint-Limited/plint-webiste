import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { homeCopy, howWeWorkAction, primaryAction } from '../../../content/copy';
import { layers } from '../../../content/layers';
import { Button } from '../../../shared/button/button';
import { LayerStack } from '../../../shared/layer-stack/layer-stack';

const INITIAL_HIGHLIGHT_DELAY = 1500;
const CYCLE_DELAY = 3400;
const CAPTION_FADE = 140;

@Component({
  selector: 'app-hero',
  imports: [LayerStack, Button],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.hero--motion]': 'motion()',
  },
})
export class Hero {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly copy = homeCopy;
  protected readonly primaryAction = primaryAction;
  protected readonly howWeWorkAction = howWeWorkAction;
  protected readonly layers = layers;

  protected readonly activeIndex = signal<number | null>(null);
  protected readonly activeLayer = computed(() => this.layers[this.activeIndex() ?? 0]);
  protected readonly captionVisible = signal(true);
  protected readonly compact = signal(false);
  protected readonly motion = signal(false);
  protected readonly pointerOffset = signal(0);

  private reducedMotion = false;
  private pointerDevice = false;
  private paused = false;
  private locked = false;
  private firstCaption = true;
  private cycleTimer: ReturnType<typeof setInterval> | null = null;
  private initialTimer: ReturnType<typeof setTimeout> | null = null;
  private captionTimer: ReturnType<typeof setTimeout> | null = null;
  private frame = 0;
  private compactQuery: MediaQueryList | null = null;

  constructor() {
    effect(() => {
      this.activeIndex();
      this.fadeCaption();
    });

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

  private fadeCaption(): void {
    if (this.firstCaption) {
      this.firstCaption = false;
      return;
    }

    if (this.reducedMotion) {
      this.captionVisible.set(true);
      return;
    }

    this.captionVisible.set(false);

    if (this.captionTimer) {
      clearTimeout(this.captionTimer);
    }

    this.captionTimer = setTimeout(() => this.captionVisible.set(true), CAPTION_FADE);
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

    if (this.captionTimer) {
      clearTimeout(this.captionTimer);
    }

    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }

    this.compactQuery?.removeEventListener('change', this.syncCompact);
  }
}
