import type { CourseCategory, CourseSummary } from '../models';

/**
 * The ten Academy categories. Read only through CourseCatalogue, never by a
 * component directly.
 */
export const courseCategories: readonly CourseCategory[] = [
  {
    id: 'software-development',
    slug: 'software-and-web-development',
    name: 'Software and Web Development',
    summary: 'Write code and build web applications, from the first page to a deployed product.',
    iconKey: 'code',
  },
  {
    id: 'artificial-intelligence',
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence (AI)',
    summary: 'Learn how AI systems work, how to use AI tools, and how to build simple models.',
    iconKey: 'sparkles',
  },
  {
    id: 'cybersecurity-networking',
    slug: 'cybersecurity-and-networking',
    name: 'Cybersecurity and Networking',
    summary: 'Understand networks, threats and access control, and learn how to protect systems.',
    iconKey: 'shield',
  },
  {
    id: 'data-science',
    slug: 'data-science-and-analytics',
    name: 'Data Science and Analytics',
    summary: 'Clean, query and interpret data, then present findings that support real decisions.',
    iconKey: 'chart',
  },
  {
    id: 'design',
    slug: 'graphics-design-and-ui-ux',
    name: 'Graphics Design and UI/UX',
    summary:
      'Design layouts, interfaces and brand assets, and test them with the people who use them.',
    iconKey: 'pen-tool',
  },
  {
    id: 'marketing-ecommerce',
    slug: 'digital-marketing-and-e-commerce',
    name: 'Digital Marketing and E-commerce',
    summary: 'Plan campaigns, run online stores and measure what brings customers in.',
    iconKey: 'megaphone',
  },
  {
    id: 'cloud-infrastructure',
    slug: 'cloud-computing-and-it-infrastructure',
    name: 'Cloud Computing and IT Infrastructure',
    summary: 'Set up servers, deploy applications and keep systems running with monitoring.',
    iconKey: 'cloud',
  },
  {
    id: 'digital-business',
    slug: 'digital-business-and-entrepreneurship',
    name: 'Digital Business and Entrepreneurship',
    summary: 'Turn an idea into an online business, with practical work on customers and pricing.',
    iconKey: 'briefcase',
  },
  {
    id: 'computer-fundamentals',
    slug: 'computer-fundamentals-and-digital-literacy',
    name: 'Computer Fundamentals and Digital Literacy',
    summary: 'Use a computer, the internet and everyday software with confidence, from the basics.',
    iconKey: 'laptop',
  },
  {
    id: 'robotics',
    slug: 'robotics-and-emerging-technologies',
    name: 'Robotics and Emerging Technologies',
    summary:
      'Work with sensors, simple robots and new tools, and learn how they are used in practice.',
    iconKey: 'bot',
  },
];

/** Populated in a later phase, when the catalogue opens. */
export const courses: readonly CourseSummary[] = [];
