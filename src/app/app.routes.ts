import { ResolveFn, Routes } from '@angular/router';
import { pageMeta } from './content/copy';
import { services } from './content/services';
import type { PageMetadata } from './core/seo.service';

const servicePage: ResolveFn<PageMetadata> = (route) => {
  const slug = route.paramMap.get('slug') ?? '';
  const service = services.find((entry) => entry.slug === slug);

  if (!service) {
    return { ...pageMeta.notFound, path: `/services/${slug}` };
  }

  return {
    title: service.name,
    description: service.cardSentence,
    path: `/services/${service.slug}`,
  };
};

export const routes: Routes = [
  {
    path: '',
    data: { seo: pageMeta.home },
    loadComponent: () => import('./pages/home/home').then((page) => page.Home),
  },
  {
    path: 'services',
    data: { seo: pageMeta.services },
    loadComponent: () => import('./pages/services/services').then((page) => page.Services),
  },
  {
    path: 'services/:slug',
    resolve: { seo: servicePage },
    loadComponent: () =>
      import('./pages/service-detail/service-detail').then((page) => page.ServiceDetail),
  },
  {
    path: 'academy',
    loadChildren: () => import('./academy/academy.routes').then((feature) => feature.academyRoutes),
  },
  {
    path: 'about',
    data: { seo: pageMeta.about },
    loadComponent: () => import('./pages/about/about').then((page) => page.About),
  },
  {
    path: 'contact',
    data: { seo: pageMeta.contact },
    loadComponent: () => import('./pages/contact/contact').then((page) => page.Contact),
  },
  {
    path: 'privacy',
    data: { seo: pageMeta.privacy },
    loadComponent: () => import('./pages/privacy/privacy').then((page) => page.Privacy),
  },
  {
    path: 'terms',
    data: { seo: pageMeta.terms },
    loadComponent: () => import('./pages/terms/terms').then((page) => page.Terms),
  },
  {
    path: '404',
    data: { seo: pageMeta.notFound },
    loadComponent: () => import('./pages/not-found/not-found').then((page) => page.NotFound),
  },
  {
    path: '**',
    data: { seo: pageMeta.notFound },
    loadComponent: () => import('./pages/not-found/not-found').then((page) => page.NotFound),
  },
];
