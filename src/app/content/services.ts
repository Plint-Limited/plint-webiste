import type { LayerId } from './layers';

export interface Service {
  readonly slug: string;
  readonly name: string;
  readonly cardSentence: string;
  readonly deliverables: readonly string[];
  readonly whereItFits: string;
  readonly layers: readonly LayerId[];
}

export const servicesPageCopy = {
  heading: 'Services',
  viewLabel: 'View service',
  backLabel: 'All services',
  deliverablesHeading: 'What we deliver',
  fitHeading: 'Where it fits',
  stackHeading: 'Layers this service uses',
} as const;

export const services: readonly Service[] = [
  {
    slug: 'custom-software',
    name: 'Custom software',
    cardSentence:
      'Platforms, portals and internal tools built around how your organisation actually works.',
    deliverables: [
      'Discovery and requirements',
      'Architecture and data model',
      'Role-based web platform',
      'Documentation and handover',
    ],
    whereItFits:
      'Use this when existing tools force your team into a process that does not match the work. We map the roles, approvals and records involved, then build a system your team can operate and extend.',
    layers: ['data', 'services', 'interface'],
  },
  {
    slug: 'web-and-mobile-apps',
    name: 'Web and mobile apps',
    cardSentence:
      'Fast, accessible web applications and Android and iOS apps, from prototype to production.',
    deliverables: [
      'Product design and prototypes',
      'Responsive web application',
      'Android and iOS apps',
      'App store release support',
    ],
    whereItFits:
      'Use this when customers or staff need a clear product on the web and on their phones. We design the flows first, then build one experience that stays consistent across screen sizes and devices.',
    layers: ['services', 'interface'],
  },
  {
    slug: 'cloud-and-devops',
    name: 'Cloud and DevOps',
    cardSentence: 'Reliable hosting, automated deployments, monitoring and backups.',
    deliverables: [
      'Cloud setup and migration',
      'CI/CD pipelines',
      'Monitoring and alerting',
      'Backup and recovery planning',
    ],
    whereItFits:
      'Use this when deployments depend on manual steps or one person who knows the server. We set up the hosting, pipelines and monitoring, then document how to run and recover the system.',
    layers: ['infrastructure'],
  },
  {
    slug: 'ai-and-automation',
    name: 'AI and automation',
    cardSentence: 'Practical automation that removes repetitive work.',
    deliverables: [
      'Workflow automation',
      'Document processing',
      'Assistants and search over your data',
      'Reporting automation',
    ],
    whereItFits:
      'Use this when routine work takes time from the people who should be doing something else. We start with one clear process, test it on real documents or records, and keep a person in the loop where a decision matters.',
    layers: ['data', 'services'],
  },
  {
    slug: 'enterprise-systems',
    name: 'Enterprise systems',
    cardSentence:
      'Business management systems for inventory, procurement, sales, finance and reporting.',
    deliverables: [
      'Process mapping',
      'Modular business system',
      'Integrations and data import',
      'Training and support',
    ],
    whereItFits:
      'Use this when inventory, procurement, sales and finance live in separate files or tools. We map the process, connect the data and build one system for the records your teams use each day.',
    layers: ['data', 'services', 'interface'],
  },
];
