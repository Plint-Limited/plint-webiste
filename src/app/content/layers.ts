export type LayerId = 'infrastructure' | 'data' | 'services' | 'interface';

/** A slab drawn by the shared stack. Academy reuses it with its learning path. */
export interface StackLayer {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  /** Half-size of the square slab, in stack units. Base layer is the largest. */
  readonly halfSize: number;
}

export interface Layer extends StackLayer {
  readonly id: LayerId;
}

/**
 * The four layers of a software product, from infrastructure at the base to the
 * interface on top. Shared by the hero, the Home "What we do" section and the
 * service detail stacks.
 */
export const layers: readonly Layer[] = [
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    description:
      'Cloud environments, networks and delivery pipelines that stay up, scale cleanly and deploy without drama.',
    halfSize: 104,
  },
  {
    id: 'data',
    name: 'Data',
    description:
      'Databases, integrations and reporting designed for accuracy, speed and clear ownership.',
    halfSize: 82,
  },
  {
    id: 'services',
    name: 'Services',
    description:
      'The APIs and business logic at the core of your product, built to be tested, secured and extended.',
    halfSize: 60,
  },
  {
    id: 'interface',
    name: 'Interface',
    description: 'Web and mobile experiences that are fast, accessible and a pleasure to use.',
    halfSize: 38,
  },
];
