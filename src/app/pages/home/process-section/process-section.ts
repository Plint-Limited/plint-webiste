import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { homeSections } from '../../../content/copy';
import { processSteps } from '../../../content/process';
import { loadMotion, type MotionRuntime } from '../../../core/motion-runtime';
import { RevealDirective } from '../../../shared/reveal.directive';
import { SectionHeading } from '../../../shared/section-heading/section-heading';

/**
 * Five steps on one scrubbed line. The line is horizontal on desktop and
 * vertical on mobile; CSS chooses the scale axis from the --p value that
 * ScrollTrigger writes. A step turns gold when the line reaches it.
 */
@Component({
  selector: 'app-process-section',
  imports: [RevealDirective, SectionHeading],
  templateUrl: './process-section.html',
  styleUrl: './process-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.process--live]': 'live()',
  },
})
export class ProcessSection {
  private readonly destroyRef = inject(DestroyRef);
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly line = viewChild.required<ElementRef<HTMLElement>>('line');
  private readonly lineFill = viewChild.required<ElementRef<HTMLElement>>('lineFill');
  private readonly markers = viewChildren<ElementRef<HTMLElement>>('marker');

  protected readonly copy = homeSections;
  protected readonly steps = processSteps;
  protected readonly activeStep = signal(-1);
  protected readonly live = signal(false);

  private trigger: InstanceType<MotionRuntime['ScrollTrigger']> | null = null;
  private fillElement: HTMLElement | null = null;
  private observer: ResizeObserver | null = null;
  private lineElement: HTMLElement | null = null;
  private destroyed = false;

  constructor() {
    afterNextRender(() => this.setup());

    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.trigger?.kill();
      this.observer?.disconnect();
      this.fillElement?.style.removeProperty('--p');
      this.lineElement?.removeAttribute('style');
    });
  }

  private setup(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.watchLine();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.activeStep.set(-1);
      return;
    }

    const fill = this.lineFill().nativeElement;
    this.fillElement = fill;
    fill.style.setProperty('--p', '0');
    this.live.set(true);

    void loadMotion().then((runtime) => {
      if (this.destroyed) {
        return;
      }

      this.trigger = runtime.ScrollTrigger.create({
        trigger: this.track().nativeElement,
        start: 'top 78%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (self) => this.update(self.progress),
        onRefresh: (self) => this.update(self.progress),
        onLeave: () => this.update(1),
        onLeaveBack: () => this.update(0),
      });

      this.update(this.trigger.progress);
    });
  }

  /**
   * Draw the line from the centre of the first marker to the centre of the
   * last one, in either orientation. CSS cannot know the marker centres.
   */
  private watchLine(): void {
    const markers = this.markers();

    if (markers.length === 0) {
      return;
    }

    this.measureLine();
    this.observer = new ResizeObserver(() => this.measureLine());
    this.observer.observe(this.track().nativeElement);

    void document.fonts.ready.then(() => {
      if (!this.destroyed) {
        this.measureLine();
      }
    });
  }

  private measureLine(): void {
    if (this.destroyed) {
      return;
    }

    const track = this.track().nativeElement;
    const line = this.line().nativeElement;
    this.lineElement = line;
    const markers = this.markers();

    if (markers.length === 0) {
      return;
    }

    const first = markers[0].nativeElement;
    const last = markers[markers.length - 1].nativeElement;
    const firstOffset = this.offsetWithin(first, track);
    const lastOffset = this.offsetWithin(last, track);
    const firstX = firstOffset.x + first.offsetWidth / 2;
    const firstY = firstOffset.y + first.offsetHeight / 2;
    const lastX = lastOffset.x + last.offsetWidth / 2;
    const lastY = lastOffset.y + last.offsetHeight / 2;
    const stacked = window.matchMedia('(max-width: 899px)').matches;

    line.style.right = 'auto';
    line.style.bottom = 'auto';

    if (stacked) {
      line.style.left = `${firstX - 0.5}px`;
      line.style.top = `${firstY}px`;
      line.style.width = '1px';
      line.style.height = `${lastY - firstY}px`;
    } else {
      line.style.left = `${firstX}px`;
      line.style.top = `${firstY - 0.5}px`;
      line.style.width = `${lastX - firstX}px`;
      line.style.height = '1px';
    }
  }

  /**
   * Layout offset from an ancestor, unaffected by the reveal transform that
   * may still be applied to a step when this runs.
   */
  private offsetWithin(element: HTMLElement, ancestor: HTMLElement): { x: number; y: number } {
    let x = 0;
    let y = 0;
    let node: HTMLElement | null = element;

    while (node && node !== ancestor) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }

    return { x, y };
  }

  private update(progress: number): void {
    if (!this.fillElement) {
      return;
    }

    this.fillElement.style.setProperty('--p', String(progress));

    const index = Math.min(this.steps.length - 1, Math.floor(progress * (this.steps.length - 1)));

    if (index !== this.activeStep()) {
      this.activeStep.set(index);
    }
  }
}
