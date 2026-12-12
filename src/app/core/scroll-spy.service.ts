import { Injectable, signal } from '@angular/core';

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'corporate-information', label: 'Corporate Information' },
  { id: 'contact', label: 'Contact' },
] as const;

export type NavSectionId = (typeof navItems)[number]['id'];

const trackedSections = ['home', 'about', 'vision', 'corporate-information', 'contact'] as const;

type TrackedSectionId = (typeof trackedSections)[number];

const navSectionFor: Record<TrackedSectionId, NavSectionId> = {
  home: 'home',
  about: 'about',
  vision: 'about',
  'corporate-information': 'corporate-information',
  contact: 'contact',
};

function isTrackedSection(id: string): id is TrackedSectionId {
  return (trackedSections as readonly string[]).includes(id);
}

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly active = signal<NavSectionId>('home');
  readonly activeSection = this.active.asReadonly();

  private readonly visible = new Set<TrackedSectionId>();

  /**
   * Watches the five section landmarks and highlights the matching nav item.
   * The observation band starts below the sticky header and ends at 30% of the
   * viewport, so exactly one section is reported for any scroll position.
   */
  start(headerOffset: () => number): () => void {
    if (typeof IntersectionObserver === 'undefined') {
      return () => undefined;
    }

    const sections = document.querySelectorAll<HTMLElement>('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!isTrackedSection(entry.target.id)) {
            continue;
          }

          if (entry.isIntersecting) {
            this.visible.add(entry.target.id);
          } else {
            this.visible.delete(entry.target.id);
          }
        }

        this.sync();
      },
      {
        // Start one pixel below the header so a section aligned by
        // scroll-margin-top still counts as intersecting.
        rootMargin: `-${Math.round(headerOffset()) + 1}px 0px -70% 0px`,
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      this.visible.clear();
    };
  }

  private sync(): void {
    const current = trackedSections.find((id) => this.visible.has(id));

    if (current) {
      this.active.set(navSectionFor[current]);
    }
  }
}
