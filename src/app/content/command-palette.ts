import { ACADEMY_BASE_PATH } from '../academy/academy.config';
import { siteConfig } from '../core/site.config';
import { contactActions, pageMeta } from './copy';
import { services } from './services';

export interface CommandPaletteItem {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly path: string | null;
  readonly href: string | null;
  readonly keywords: string;
}

export const commandPaletteCopy = {
  triggerLabel: 'Search',
  triggerAriaLabel: 'Search pages and services',
  title: 'Search',
  description: 'Jump to a page or service, or contact us directly.',
  inputLabel: 'Search pages and services',
  placeholder: 'Type a page or service',
  resultsLabel: 'Search results',
  emptyLabel: 'No pages or services match your search.',
  closeLabel: 'Close search',
  pageDetail: 'Page',
  serviceDetail: 'Service',
  hint: 'Use the arrow keys to move through results and press Enter to open one.',
  shortcutHint: 'Ctrl K / Cmd K',
} as const;

const pages: readonly CommandPaletteItem[] = [
  {
    id: 'page-home',
    label: pageMeta.home.title,
    detail: commandPaletteCopy.pageDetail,
    path: pageMeta.home.path,
    href: null,
    keywords: 'home start foundation software products',
  },
  {
    id: 'page-services',
    label: pageMeta.services.title,
    detail: commandPaletteCopy.pageDetail,
    path: pageMeta.services.path,
    href: null,
    keywords: 'services what we build software',
  },
  {
    id: 'page-academy',
    label: 'PLINT Academy',
    detail: commandPaletteCopy.pageDetail,
    path: ACADEMY_BASE_PATH,
    href: null,
    keywords: 'academy learn course courses training skills students instructors',
  },
  {
    id: 'page-about',
    label: pageMeta.about.title,
    detail: commandPaletteCopy.pageDetail,
    path: pageMeta.about.path,
    href: null,
    keywords: 'about company who we are vision mission values',
  },
  {
    id: 'page-contact',
    label: pageMeta.contact.title,
    detail: commandPaletteCopy.pageDetail,
    path: pageMeta.contact.path,
    href: null,
    keywords: 'contact start a project enquiry quote',
  },
  {
    id: 'page-privacy',
    label: pageMeta.privacy.title,
    detail: commandPaletteCopy.pageDetail,
    path: pageMeta.privacy.path,
    href: null,
    keywords: 'privacy data protection personal information ndpa',
  },
  {
    id: 'page-terms',
    label: pageMeta.terms.title,
    detail: commandPaletteCopy.pageDetail,
    path: pageMeta.terms.path,
    href: null,
    keywords: 'terms legal website use',
  },
];

const serviceItems: readonly CommandPaletteItem[] = services.map((service) => ({
  id: `service-${service.slug}`,
  label: service.name,
  detail: commandPaletteCopy.serviceDetail,
  path: `/services/${service.slug}`,
  href: null,
  keywords: `${service.name} ${service.cardSentence} ${service.deliverables.join(' ')}`,
}));

export const commandPaletteItems: readonly CommandPaletteItem[] = [
  ...pages,
  ...serviceItems,
  {
    id: 'contact-whatsapp',
    label: contactActions.whatsappLabel,
    detail: contactActions.whatsappDetail,
    path: null,
    href: siteConfig.whatsappHref,
    keywords: 'whatsapp chat message contact talk',
  },
  {
    id: 'contact-phone',
    label: contactActions.phoneLabel,
    detail: contactActions.phoneDetail,
    path: null,
    href: siteConfig.telHref,
    keywords: `phone call contact ${siteConfig.phoneDisplay} ${siteConfig.phoneE164}`,
  },
  {
    id: 'contact-email',
    label: contactActions.emailLabel,
    detail: contactActions.emailDetail,
    path: null,
    href: `mailto:${siteConfig.email}`,
    keywords: `email contact message ${siteConfig.email}`,
  },
];
