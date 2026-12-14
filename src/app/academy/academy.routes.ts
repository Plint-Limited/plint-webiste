import { Routes } from '@angular/router';
import { academyMeta } from './content/seo';
import { CourseCatalogue } from './data/course-catalogue';
import { StaticCourseCatalogue } from './data/static-course-catalogue';

/**
 * The Academy feature boundary. Providers here live in the lazy injector, so
 * the catalogue and its content stay out of the initial bundle.
 */
export const academyRoutes: Routes = [
  {
    path: '',
    data: { seo: academyMeta },
    providers: [{ provide: CourseCatalogue, useClass: StaticCourseCatalogue }],
    loadComponent: () =>
      import('./pages/academy-landing/academy-landing').then((page) => page.AcademyLanding),
  },
];
