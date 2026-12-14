import { ACADEMY_BASE_PATH } from '../academy/academy.config';

export interface HomeCopy {
  readonly heading: string;
  readonly lede: string;
  readonly stackLabel: string;
  readonly chipsLabel: string;
}

export const homeCopy: HomeCopy = {
  heading: 'We build the foundations software runs on.',
  lede: 'PLINT designs and engineers web, mobile and cloud software for organisations that need it to work on day one and keep working as they grow.',
  stackLabel:
    'The four layers of a software product, from infrastructure at the base to the interface on top',
  chipsLabel: 'Choose a layer',
};

export interface HomeSectionsCopy {
  readonly whatWeDoHeading: string;
  readonly whatWeDoBody: string;
  readonly servicesHeading: string;
  readonly processHeading: string;
  readonly whyHeading: string;
  readonly workHeading: string;
  readonly ctaHeading: string;
  readonly ctaBody: string;
}

export const homeSections = {
  whatWeDoHeading: 'Every product stands on layers most people never see.',
  whatWeDoBody:
    'We design all of them together, so what you ship is stable underneath and effortless on top.',
  servicesHeading: 'What we build',
  processHeading: 'How we work',
  whyHeading: 'Why PLINT',
  workHeading: 'Selected work',
  ctaHeading: 'Have a product in mind?',
  ctaBody: 'Tell us what you are building and we will reply by email.',
} satisfies HomeSectionsCopy;

export interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly fragment?: string;
}

export const primaryAction: NavItem = { label: 'Start a project', path: '/contact' };

export const howWeWorkAction: NavItem = { label: 'How we work', path: '/', fragment: 'process' };

export const academyNav: NavItem = { label: 'Academy', path: ACADEMY_BASE_PATH };

export const primaryNav: readonly NavItem[] = [
  { label: 'Services', path: '/services' },
  academyNav,
  howWeWorkAction,
  { label: 'About us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const footerNav: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  academyNav,
  { label: 'About us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export interface AcademyTeaserCopy {
  readonly heading: string;
  readonly body: string;
  readonly actionLabel: string;
}

export const academyTeaser = {
  heading: 'PLINT Academy: Learn. Build. Innovate.',
  body: 'A digital learning and technology initiative by PLINT LIMITED, launching soon.',
  actionLabel: 'Explore the Academy',
} satisfies AcademyTeaserCopy;

export const skipLinkLabel = 'Skip to main content';

export interface ContactActionsCopy {
  readonly whatsappLabel: string;
  readonly whatsappAriaLabel: string;
  readonly phoneLabel: string;
  readonly phoneAriaLabel: string;
  readonly emailLabel: string;
  readonly emailAriaLabel: string;
  readonly whatsappDetail: string;
  readonly phoneDetail: string;
  readonly emailDetail: string;
}

export const contactActions = {
  whatsappLabel: 'Chat on WhatsApp',
  whatsappAriaLabel: 'Chat with PLINT on WhatsApp',
  phoneLabel: 'Call us',
  phoneAriaLabel: 'Call PLINT',
  emailLabel: 'Email us',
  emailAriaLabel: 'Email PLINT',
  whatsappDetail: 'WhatsApp',
  phoneDetail: 'Phone',
  emailDetail: 'Email',
} satisfies ContactActionsCopy;

export interface PageCopy {
  readonly heading: string;
}

export const pageCopy = {
  contact: { heading: 'Start a project' },
  privacy: { heading: 'Privacy Policy' },
  terms: { heading: 'Terms of Use' },
} satisfies Record<string, PageCopy>;

export interface AboutCopy {
  readonly heading: string;
  readonly story: string;
  readonly lead: string;
  readonly vision: { readonly heading: string; readonly body: string };
  readonly mission: { readonly heading: string; readonly body: string };
  readonly philosophy: string;
  readonly valuesLabel: string;
  readonly company: {
    readonly heading: string;
    readonly labels: {
      readonly name: string;
      readonly rc: string;
      readonly legalStructure: string;
      readonly country: string;
      readonly email: string;
      readonly address: string;
    };
    readonly legalStructure: string;
    readonly country: string;
  };
  readonly closingLine: string;
}

export const aboutCopy = {
  heading: 'Who we are',
  story:
    'PLINT LIMITED is a Nigerian incorporated company established with a vision for enterprise, innovation and sustainable growth. We believe that meaningful progress begins with strong foundations—built around integrity, purposeful thinking, responsible business practices, and the continuous pursuit of opportunities.',
  lead: 'The name PLINT is inspired by the architectural concept of a plinth—a strong, load-bearing base engineered to support something greater. Established with this philosophy at its core, PLINT LIMITED exists to build with purpose, grow with direction, and create possibilities that extend beyond today.',
  vision: {
    heading: 'Vision',
    body: 'To build a respected and enduring company recognised for integrity, enterprise, innovation, and meaningful contribution to sustainable progress.',
  },
  mission: {
    heading: 'Mission',
    body: 'To pursue meaningful opportunities, build lasting relationships, and create value through responsible business practices, purposeful innovation, and a commitment to excellence.',
  },
  philosophy:
    'We believe that strong foundations create lasting possibilities. Operating with long-term discipline, we remain focused on building a resilient company with the clarity and capacity to evolve with changing opportunities.',
  valuesLabel: 'Values',
  company: {
    heading: 'Company information',
    labels: {
      name: 'Company name',
      rc: 'RC number',
      legalStructure: 'Legal structure',
      country: 'Country of incorporation',
      email: 'Email',
      address: 'Registered address',
    },
    legalStructure: 'Private Company Limited by Shares',
    country: 'Federal Republic of Nigeria',
  },
  closingLine: "A Foundation for What's Next.",
} satisfies AboutCopy;

export interface PageMetaCopy {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly noindex?: boolean;
}

export const pageMeta = {
  home: {
    title: 'Home',
    description:
      'PLINT designs and engineers web, mobile and cloud software for organisations that need it to work on day one and keep working as they grow.',
    path: '/',
  },
  services: {
    title: 'Services',
    description:
      'Custom software, web and mobile apps, cloud and DevOps, AI and automation and enterprise systems, built by PLINT LIMITED.',
    path: '/services',
  },
  about: {
    title: 'About',
    description:
      'PLINT LIMITED is a Nigerian software company. Read who we are, our vision and mission, and the values behind our work.',
    path: '/about',
  },
  contact: {
    title: 'Contact',
    description:
      'Tell us what you need. Reach us on WhatsApp, by phone or by email, or send the form. Start a project with PLINT LIMITED.',
    path: '/contact',
  },
  privacy: {
    title: 'Privacy',
    description:
      'How PLINT LIMITED collects, uses and protects the personal information you send through this website.',
    path: '/privacy',
  },
  terms: {
    title: 'Terms',
    description: 'The terms that apply when you use the PLINT LIMITED website.',
    path: '/terms',
  },
  notFound: {
    title: 'Page not found',
    description: 'The page you are looking for does not exist or has moved.',
    path: '/404',
    noindex: true,
  },
} satisfies Record<string, PageMetaCopy>;

export const footerCopy = {
  companyHeading: 'Company',
  servicesHeading: 'Services',
  contactHeading: 'Contact',
  privacyLabel: 'Privacy',
  termsLabel: 'Terms',
};

export interface NotFoundCopy {
  readonly code: string;
  readonly heading: string;
  readonly body: string;
  readonly homeLabel: string;
  readonly contactLabel: string;
  readonly homePath: string;
  readonly contactPath: string;
  readonly stackLabel: string;
}

export const notFoundCopy: NotFoundCopy = {
  code: '404',
  heading: 'This page is not here.',
  body: 'The address may be wrong, or the page may have moved. Return home, or tell us what you need.',
  homeLabel: 'Return home',
  contactLabel: 'Start a project',
  homePath: '/',
  contactPath: '/contact',
  stackLabel: 'The PLINT layered stack, at rest',
};
