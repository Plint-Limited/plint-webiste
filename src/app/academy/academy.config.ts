/**
 * The one source of every Academy link. If the section moves to its own
 * subdomain later, change this value and nothing else in the UI.
 */
export const ACADEMY_BASE_PATH = '/academy';

/** Builds an Academy URL, with an optional in-page section fragment. */
export function academyHref(fragment?: string): string {
  return fragment ? `${ACADEMY_BASE_PATH}#${fragment}` : ACADEMY_BASE_PATH;
}

export const academySections = {
  categories: 'categories',
  waitlist: 'waitlist',
} as const;
