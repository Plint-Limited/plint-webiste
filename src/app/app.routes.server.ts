import { RenderMode, ServerRoute } from '@angular/ssr';
import { services } from './content/services';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'services/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => services.map((service) => ({ slug: service.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
