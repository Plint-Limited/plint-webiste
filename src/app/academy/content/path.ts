import type { StackLayer } from '../../content/layers';

/**
 * The four stages of the Academy path, from the base upward. The shared stack
 * renders them with the same slab geometry, labels and motion as the hero.
 */
export const learningPath: readonly StackLayer[] = [
  {
    id: 'foundations',
    name: 'Foundations',
    description: 'Digital literacy and the core concepts everything else builds on.',
    halfSize: 104,
  },
  {
    id: 'skills',
    name: 'Skills',
    description: 'Guided courses in the skills businesses and careers need.',
    halfSize: 82,
  },
  {
    id: 'projects',
    name: 'Projects',
    description: 'Hands-on projects that become a portfolio.',
    halfSize: 60,
  },
  {
    id: 'certification',
    name: 'Certification',
    description: 'Assessments and certificates that show what you can do.',
    halfSize: 38,
  },
];
