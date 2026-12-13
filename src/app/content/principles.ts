export interface Principle {
  readonly name: string;
  readonly description: string;
}

export const principles: readonly Principle[] = [
  {
    name: 'Foundations first',
    description:
      'We settle architecture, data and security before screens, so the product can grow without a rewrite.',
  },
  {
    name: 'Plain communication',
    description: 'You get clear scope, honest timelines and regular demos, with no jargon.',
  },
  {
    name: 'Secure by default',
    description:
      'Authentication, access control, backups and logging are part of every build, not extras.',
  },
  {
    name: 'Built to be owned',
    description: 'Clean code, documentation and full source ownership, so you are never locked in.',
  },
];
