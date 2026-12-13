export interface Toolkit {
  readonly label: string;
  readonly ariaLabel: string;
  readonly items: readonly string[];
}

export const toolkit: Toolkit = {
  label: 'Our toolkit',
  ariaLabel: 'Technologies we work with',
  items: ['Angular', '.NET', 'Python', 'PostgreSQL', 'React Native', 'Docker', 'Cloudflare'],
};
