import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

export interface MotionRuntime {
  readonly gsap: typeof Gsap;
  readonly ScrollTrigger: typeof ScrollTriggerType;
  readonly Lenis: typeof Lenis;
}

let runtime: Promise<MotionRuntime> | null = null;

/**
 * Loads GSAP, ScrollTrigger and Lenis once, after the first render. Keeping the
 * imports dynamic keeps the motion library out of the initial bundle, so the
 * prerendered page hydrates without it.
 */
export function loadMotion(): Promise<MotionRuntime> {
  runtime ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(
    ([gsapModule, triggerModule, lenisModule]) => {
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsapModule.gsap.registerPlugin(ScrollTrigger);

      return { gsap: gsapModule.gsap, ScrollTrigger, Lenis: lenisModule.default };
    },
  );

  return runtime;
}
