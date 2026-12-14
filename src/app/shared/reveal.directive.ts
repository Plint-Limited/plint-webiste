import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { loadMotion, type MotionRuntime } from '../core/motion-runtime';

/**
 * Reveals its host, or the children marked [plintRevealItem], once when they
 * enter the viewport. Nothing is hidden until js-anim is present, so the
 * prerendered page and reduced-motion users see the final state immediately.
 * The motion library loads after the first paint.
 */
@Directive({
  // The spec fixes this attribute name, outside the app prefix convention.
  // eslint-disable-next-line @angular-eslint/directive-selector
  selector: '[plintReveal]',
})
export class RevealDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  private runtime: MotionRuntime | null = null;
  private trigger: InstanceType<MotionRuntime['ScrollTrigger']> | null = null;
  private targets: HTMLElement[] = [];
  private destroyed = false;

  constructor() {
    afterNextRender(() => this.setup());
    this.destroyRef.onDestroy(() => this.teardown());
  }

  private setup(): void {
    if (typeof window === 'undefined') {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    if (!document.documentElement.classList.contains('js-anim')) {
      return;
    }

    const element = this.host.nativeElement;
    const items = Array.from(element.querySelectorAll<HTMLElement>('[plintRevealItem]'));
    this.targets = items.length > 0 ? items : [element];

    void loadMotion().then((runtime) => {
      if (this.destroyed || this.targets.length === 0) {
        return;
      }

      this.runtime = runtime;
      runtime.gsap.set(this.targets, { opacity: 0, y: 24 });

      this.trigger = runtime.ScrollTrigger.create({
        trigger: element,
        start: 'top 85%',
        once: true,
        onEnter: () => this.play(),
      });

      if (this.trigger.isActive || this.trigger.progress > 0) {
        this.play();
      }
    });
  }

  private play(): void {
    if (!this.runtime || this.targets.length === 0) {
      return;
    }

    this.runtime.gsap.to(this.targets, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out',
      overwrite: true,
    });
  }

  private teardown(): void {
    this.destroyed = true;
    this.trigger?.kill();
    this.trigger = null;

    if (!this.runtime || this.targets.length === 0) {
      this.targets = [];
      return;
    }

    this.runtime.gsap.killTweensOf(this.targets);
    this.runtime.gsap.set(this.targets, { clearProps: 'opacity,transform' });
    this.targets = [];
  }
}
