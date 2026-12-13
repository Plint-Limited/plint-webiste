import { DestroyRef, Injectable, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

let scrollTriggerRegistered = false;

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const TOUCH_QUERY = '(hover: none), (pointer: coarse)';

/**
 * Owns the motion layer: GSAP with ScrollTrigger and Lenis smooth scrolling.
 * Nothing here runs on the server, under reduced motion or when the device
 * scrolls natively by touch.
 */
@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly destroyRef = inject(DestroyRef);

  private lenis: Lenis | null = null;
  private ticker: ((time: number) => void) | null = null;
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

    if (!scrollTriggerRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerRegistered = true;
    }

    void document.fonts.ready.then(() => {
      if (!this.destroyed) {
        ScrollTrigger.refresh();
      }
    });

    if (window.matchMedia(TOUCH_QUERY).matches) {
      return;
    }

    const lenis = new Lenis({ duration: 1.1, autoRaf: false });
    this.lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    this.ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(this.ticker);
    gsap.ticker.lagSmoothing(0);
  }

  private stop(): void {
    this.destroyed = true;

    if (this.ticker) {
      gsap.ticker.remove(this.ticker);
      this.ticker = null;
    }

    this.lenis?.destroy();
    this.lenis = null;

    if (typeof document === 'undefined') {
      return;
    }

    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

    document.documentElement.classList.remove('js-anim');
  }
}
