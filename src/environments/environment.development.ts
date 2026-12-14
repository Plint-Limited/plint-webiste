/**
 * Academy build stage. Only 'coming-soon' is implemented: it shows the
 * landing page and the waitlist. 'catalogue' and 'lms' are typed placeholders
 * for later phases and must not be switched on until those pages exist.
 */
export type AcademyStatus = 'coming-soon' | 'catalogue' | 'lms';

export interface Environment {
  readonly production: boolean;
  readonly web3formsKey: string;
  readonly academy: { readonly status: AcademyStatus };
}

export const environment: Environment = {
  production: false,
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  academy: { status: 'coming-soon' },
};
