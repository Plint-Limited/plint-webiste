export interface ProcessStep {
  readonly number: number;
  readonly name: string;
  readonly description: string;
}

export const processSteps: readonly ProcessStep[] = [
  {
    number: 1,
    name: 'Discover',
    description:
      'We learn your goals, users and constraints, then write down what success looks like.',
  },
  {
    number: 2,
    name: 'Design',
    description: 'Flows, prototypes and a visual system you can react to before we build.',
  },
  {
    number: 3,
    name: 'Build',
    description: 'Short delivery cycles with working software you can test every week.',
  },
  {
    number: 4,
    name: 'Launch',
    description: 'Testing, security review, deployment and a full handover of what we built.',
  },
  {
    number: 5,
    name: 'Support',
    description: 'Monitoring, fixes and planned improvements after go-live.',
  },
];
