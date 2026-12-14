import { DestroyRef, Injectable, afterNextRender, inject } from '@angular/core';
import { loadMotion, type MotionRuntime } from './motion-runtime';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const TOUCH_QUERY = '(hover: none), (pointer: coarse)';
const MOTION_TIMEOUT = 3000;

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
};

/**
 * Owns the motion layer: GSAP with ScrollTrigger and Lenis smooth scrolling.
 * The library arrives after the first paint, so hydration is not blocked.
 * Nothing here runs on the server, under reduced motion or on touch devices.
 */
@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly destroyRef = inject(DestroyRef);

  private runtime: MotionRuntime | null = null;
  private trigger: MotionRuntime['ScrollTrigger'] | null = null;
  private lenis: InstanceType<MotionRuntime['Lenis']> | null = null;
  private ticker: ((time: number) => void) | null = null;
  private revealTimer: ReturnType<typeof setTimeout> | null = null;
  private reducedMotion = false;
  private destroyed = false;

  constructor() {
    afterNextRender(() => this.start());

    this.destroyRef.onDestroy(() => this.stop());
  }

  /** True when the visitor asked the system to reduce motion. */
  get prefersReducedMotion(): boolean {
    return this.reducedMotion;
  }

  /** Pauses smooth scrolling while a modal owns the viewport. */
  stopScroll(): void {
    this.lenis?.stop();
  }

  /** Resumes smooth scrolling after a modal closes. */
  startScroll(): void {
    this.lenis?.start();
  }

  /**
   * Scrolls to a number, element or selector. Offset is the space to keep above
   * an element, normally the sticky header height.
   */
  scrollTo(target: number | string | HTMLElement, offset = 0): void {
    if (this.destroyed || typeof document === 'undefined') {
      return;
    }

    if (typeof target === 'number') {
      this.scrollToPosition(target);
      return;
    }

    const element = typeof target === 'string' ? document.querySelector(target) : target;

    if (element instanceof HTMLElement) {
      this.scrollToPosition(element.getBoundingClientRect().top + window.scrollY - offset);
    }
  }

  private scrollToPosition(top: number): void {
    if (this.lenis) {
      this.lenis.scrollTo(top, { immediate: top === 0 });
      return;
    }

    window.scrollTo({ top, behavior: this.reducedMotion ? 'auto' : 'smooth' });
  }

  private start(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;

    if (this.reducedMotion) {
      return;
    }

    document.documentElement.classList.add('js-anim');

    // If the chunk fails or the network stalls, show the content anyway.
    this.revealTimer = setTimeout(() => {
      if (!this.runtime) {
        document.documentElement.classList.remove('js-anim');
      }
    }, MOTION_TIMEOUT);

    const idleWindow = window as IdleWindow;
    const begin = (): void => this.beginMotion();

    if (idleWindow.requestIdleCallback) {
      idleWindow.requestIdleCallback(begin, { timeout: MOTION_TIMEOUT });
    } else {
      setTimeout(begin, 200);
    }
  }

  private beginMotion(): void {
    void loadMotion().then((runtime) => {
      if (this.destroyed) {
        return;
      }

      this.runtime = runtime;
      this.trigger = runtime.ScrollTrigger;

      if (this.revealTimer) {
        clearTimeout(this.revealTimer);
        this.revealTimer = null;
      }

      void document.fonts.ready.then(() => {
        if (!this.destroyed) {
          runtime.ScrollTrigger.refresh();
        }
      });

      if (window.matchMedia(TOUCH_QUERY).matches) {
        return;
      }

      const lenis = new runtime.Lenis({ duration: 1.1, autoRaf: false });
      this.lenis = lenis;

      lenis.on('scroll', runtime.ScrollTrigger.update);

      this.ticker = (time: number) => lenis.raf(time * 1000);
      runtime.gsap.ticker.add(this.ticker);
      runtime.gsap.ticker.lagSmoothing(0);
    });
  }

  private stop(): void {
    this.destroyed = true;

    if (this.revealTimer) {
      clearTimeout(this.revealTimer);
    }

    if (this.ticker && this.runtime) {
      this.runtime.gsap.ticker.remove(this.ticker);
      this.ticker = null;
    }

    this.lenis?.destroy();
    this.lenis = null;

    if (typeof document === 'undefined') {
      return;
    }

    this.trigger?.getAll().forEach((entry) => entry.kill());
    document.documentElement.classList.remove('js-anim');
  }
}
