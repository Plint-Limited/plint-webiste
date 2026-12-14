/**
 * Academy build stage. Only 'coming-soon' is implemented: it shows the
 * landing page and the waitlist. 'catalogue' and 'lms' are typed placeholders
 * for later phases and must not be switched on until those pages exist.
 */
export type AcademyStatus = 'coming-soon' | 'catalogue' | 'lms';

export interface Environment {
  readonly production: boolean;
  readonly web3formsKey: string;
  /**
   * Optional second Web3Forms key. When it is set, Academy waitlist emails go
   * to the inbox of that key instead of the main inbox. Empty means the main
   * key is used.
   */
  readonly web3formsWaitlistKey?: string;
  /**
   * Ask Web3Forms for the visitor confirmation email. Web3Forms has no request
   * field for this: the autoresponder must be enabled in the dashboard, and
   * only a paid plan includes it. Default false.
   */
  readonly waitlistAutoResponse: boolean;
  readonly academy: { readonly status: AcademyStatus };
}

export const environment: Environment = {
  production: false,
  web3formsKey: 'd478c17e-c14b-46cb-848a-0954dff9fefa',
  web3formsWaitlistKey: '',
  waitlistAutoResponse: false,
  academy: { status: 'coming-soon' },
};
