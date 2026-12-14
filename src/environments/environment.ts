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
  production: true,
  web3formsKey: '93f99b94-42fd-4a67-8117-46ff33d5bc39',
  academy: { status: 'coming-soon' },
};
