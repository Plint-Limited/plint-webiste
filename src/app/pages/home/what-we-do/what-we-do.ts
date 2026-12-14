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
import { homeCopy, homeSections } from '../../../content/copy';
import { layers } from '../../../content/layers';
import { loadMotion, type MotionRuntime } from '../../../core/motion-runtime';
import { LayerStack } from '../../../shared/layer-stack/layer-stack';
import { RevealDirective } from '../../../shared/reveal.directive';
import { SectionHeading } from '../../../shared/section-heading/section-heading';

/**
 * The scroll echo of the hero stack. The layer list drives the gold layer
 * through a ScrollTrigger; the stack stays beside the text on desktop and sits
 * above it on mobile. There is no pinning.
 */
@Component({
  selector: 'app-what-we-do',
  imports: [LayerStack, RevealDirective, SectionHeading],
  templateUrl: './what-we-do.html',
  styleUrl: './what-we-do.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatWeDo {
  private readonly destroyRef = inject(DestroyRef);
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('layerList');

  protected readonly copy = homeSections;
  protected readonly heroCopy = homeCopy;
  protected readonly layers = layers;
  protected readonly activeIndex = signal(0);

  private trigger: InstanceType<MotionRuntime['ScrollTrigger']> | null = null;
  private destroyed = false;

  constructor() {
    afterNextRender(() => this.setup());
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.trigger?.kill();
    });
  }

  private setup(): void {
    if (typeof window === 'undefined') {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.activeIndex.set(this.layers.length - 1);
      return;
    }

    void loadMotion().then((runtime) => {
      if (this.destroyed) {
        return;
      }

      this.trigger = runtime.ScrollTrigger.create({
        trigger: this.list().nativeElement,
        start: 'top 72%',
        end: 'bottom 55%',
        onUpdate: (self) => {
          const index = Math.min(
            this.layers.length - 1,
            Math.floor(self.progress * this.layers.length),
          );

          if (index !== this.activeIndex()) {
            this.activeIndex.set(index);
          }
        },
        onLeave: () => this.activeIndex.set(this.layers.length - 1),
        onLeaveBack: () => this.activeIndex.set(0),
      });
    });
  }
}
