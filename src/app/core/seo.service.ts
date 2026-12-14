import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { siteConfig } from './site.config';

export interface PageMetadata {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly noindex?: boolean;
  /** Full document title when the route should not get the legal-name suffix. */
  readonly fullTitle?: string;
}

const STRUCTURED_DATA_ID = 'plint-structured-data';
const SOCIAL_IMAGE = `${siteConfig.website}/brand/og-image.png`;

function isPageMetadata(value: unknown): value is PageMetadata {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    typeof record['title'] === 'string' &&
    typeof record['description'] === 'string' &&
    typeof record['path'] === 'string'
  );
}

/**
 * Applies the metadata of the active route. The page data comes from the route
 * data or resolver, so every page owns its title and description.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly current = signal<PageMetadata | null>(null);

  private started = false;

  init(): void {
    if (this.started) {
      return;
    }

    this.started = true;
    this.injectStructuredData();

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.applyCurrentRoute());
  }

  private applyCurrentRoute(): void {
    let route = this.router.routerState.root;

    while (route.firstChild) {
      route = route.firstChild;
    }

    const page = route.snapshot.data['seo'];

    if (isPageMetadata(page)) {
      this.applyPage(page);
    }
  }

  private applyPage(page: PageMetadata): void {
    const title = page.fullTitle ?? `${page.title} | ${siteConfig.legalName}`;
    const url = `${siteConfig.website}${page.path}`;

    this.current.set(page);
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: siteConfig.legalName });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: SOCIAL_IMAGE });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: page.description });
    this.meta.updateTag({ name: 'twitter:image', content: SOCIAL_IMAGE });

    if (page.noindex) {
      this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    } else {
      this.meta.removeTag('name="robots"');
    }

    if (page.noindex) {
      this.document.querySelectorAll('link[rel="canonical"]').forEach((link) => link.remove());
    } else {
      this.setCanonical(url);
    }
  }

  private setCanonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }

    link.href = url;
  }

  private injectStructuredData(): void {
    if (this.document.getElementById(STRUCTURED_DATA_ID)) {
      return;
    }

    const organization = {
      '@type': 'Organization',
      '@id': `${siteConfig.website}/#organization`,
      name: siteConfig.legalName,
      legalName: siteConfig.legalName,
      url: `${siteConfig.website}/`,
      email: siteConfig.email,
      telephone: siteConfig.phoneE164,
      logo: `${siteConfig.website}/brand/plint-emblem.png`,
      identifier: siteConfig.rcNumber,
    };

    const website = {
      '@type': 'WebSite',
      '@id': `${siteConfig.website}/#website`,
      name: siteConfig.legalName,
      url: `${siteConfig.website}/`,
      inLanguage: 'en',
      publisher: { '@id': `${siteConfig.website}/#organization` },
    };

    const script = this.document.createElement('script');
    script.id = STRUCTURED_DATA_ID;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [organization, website],
    });

    this.document.head.appendChild(script);
  }
}
