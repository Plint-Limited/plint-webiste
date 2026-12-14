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
  web3formsKey: 'd478c17e-c14b-46cb-848a-0954dff9fefa',
  academy: { status: 'coming-soon' },
};
