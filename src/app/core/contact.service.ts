import { Injectable } from '@angular/core';
import { contactConfig } from '../content/contact.config';
import { environment } from '../../environments/environment';

export interface ContactEnquiry {
  readonly name: string;
  readonly email: string;
  readonly company: string;
  readonly phone: string;
  readonly service: string;
  readonly budget: string;
  readonly timeline: string;
  readonly message: string;
  readonly botcheck: string;
}

export interface AcademyWaitlistSignup {
  readonly name: string;
  readonly email: string;
  readonly interests: readonly string[];
  readonly role: string;
  readonly phone: string;
  readonly botcheck: string;
}

/** Why a submission did not reach the inbox. */
export type DeliveryFailure = 'network' | 'timeout' | 'rejected' | 'unexpected' | 'cooldown';

export type DeliveryResult =
  | { readonly success: true; readonly skipped: boolean }
  | { readonly success: false; readonly reason: DeliveryFailure; readonly detail: string };

/** One Web3Forms POST, after the local guards have run. */
export interface FormRequest {
  readonly fields: Readonly<Record<string, string>>;
  readonly botcheck: string;
  readonly elapsedMs: number;
  /** Key to use instead of the main key, for a separate inbox. */
  readonly accessKey?: string;
  /** Ask Web3Forms to send the visitor a confirmation. */
  readonly autoResponse?: boolean;
}

const ENDPOINT = 'https://api.web3forms.com/submit';
const PLACEHOLDER_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';
const ACADEMY_WAITLIST_SUBJECT = 'New PLINT Academy waitlist signup';
const ACADEMY_WAITLIST_FROM = 'PLINT Academy waitlist';
const ACADEMY_WAITLIST_FORM = 'academy-waitlist';
const UNSPECIFIED_INTERESTS = 'Not specified';

/**
 * Delivers every site form to Web3Forms through one code path: the same
 * honeypot, minimum fill time, timeout, response check, failure classes and
 * cooldown. The contact form and the Academy waitlist only build their fields.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private cooldownUntil = 0;

  async submit(enquiry: ContactEnquiry, elapsedMs: number): Promise<DeliveryResult> {
    return this.submitForm({
      fields: {
        subject: `${contactConfig.subjectPrefix} ${enquiry.name}`,
        from_name: enquiry.name,
        name: enquiry.name,
        email: enquiry.email,
        company: enquiry.company,
        phone: enquiry.phone,
        service: enquiry.service,
        budget: enquiry.budget,
        timeline: enquiry.timeline,
        message: enquiry.message,
      },
      botcheck: enquiry.botcheck,
      elapsedMs,
    });
  }

  async submitWaitlist(signup: AcademyWaitlistSignup, elapsedMs: number): Promise<DeliveryResult> {
    const interests =
      signup.interests.length > 0 ? signup.interests.join(', ') : UNSPECIFIED_INTERESTS;
    const role = signup.role.length > 0 ? signup.role : UNSPECIFIED_INTERESTS;
    const phone = signup.phone.trim();

    return this.submitForm({
      accessKey: environment.web3formsWaitlistKey,
      autoResponse: environment.waitlistAutoResponse,
      fields: {
        subject: ACADEMY_WAITLIST_SUBJECT,
        from_name: ACADEMY_WAITLIST_FROM,
        name: signup.name,
        email: signup.email,
        form_type: ACADEMY_WAITLIST_FORM,
        joining_as: role,
        interests,
        ...(phone.length > 0 ? { phone } : {}),
        message: this.buildWaitlistSummary({ role, interests, phone }),
      },
      botcheck: signup.botcheck,
      elapsedMs,
    });
  }

  /** The single delivery path. Every form goes through this method. */
  async submitForm(request: FormRequest): Promise<DeliveryResult> {
    if (request.botcheck.length > 0 || request.elapsedMs < contactConfig.limits.minFillMs) {
      this.startCooldown();
      return { success: true, skipped: true };
    }

    if (this.isCoolingDown()) {
      return {
        success: false,
        reason: 'cooldown',
        detail: 'A form was sent moments ago. The 30 second client cooldown is still running.',
      };
    }

    const accessKey = (request.accessKey?.trim() ?? '') || environment.web3formsKey.trim();

    if (accessKey.length === 0 || accessKey === PLACEHOLDER_KEY) {
      this.warnMissingKey();
      return {
        success: false,
        reason: 'unexpected',
        detail: 'No Web3Forms access key is set in the environment files.',
      };
    }

    if (request.autoResponse) {
      this.noteAutoResponse();
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), contactConfig.limits.timeoutMs);

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          ...request.fields,
          botcheck: request.botcheck,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        return {
          success: false,
          reason: 'unexpected',
          detail: `The form service answered with HTTP ${response.status}.`,
        };
      }

      let payload: unknown;

      try {
        payload = await response.json();
      } catch {
        return {
          success: false,
          reason: 'unexpected',
          detail: 'The form service answered with a body that is not JSON.',
        };
      }

      if (!this.isRecord(payload)) {
        return {
          success: false,
          reason: 'unexpected',
          detail: 'The form service answered with an unknown payload.',
        };
      }

      if (payload['success'] !== true) {
        const providerMessage = typeof payload['message'] === 'string' ? payload['message'] : '';

        return {
          success: false,
          reason: 'rejected',
          detail:
            providerMessage.length > 0
              ? `The form service rejected the submission: ${providerMessage}`
              : 'The form service rejected the submission without a reason.',
        };
      }

      this.startCooldown();
      return { success: true, skipped: false };
    } catch {
      const timedOut = controller.signal.aborted;

      return {
        success: false,
        reason: timedOut ? 'timeout' : 'network',
        detail: timedOut
          ? `The request did not finish within ${contactConfig.limits.timeoutMs / 1000} seconds.`
          : 'The request could not reach the form service. Check the connection.',
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private buildWaitlistSummary(parts: {
    readonly role: string;
    readonly interests: string;
    readonly phone: string;
  }): string {
    const lines = [
      'Waitlist signup.',
      `Joining as: ${parts.role}.`,
      `Interests: ${parts.interests}.`,
    ];

    if (parts.phone.length > 0) {
      lines.push(`Phone: ${parts.phone}.`);
    }

    return lines.join(' ');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }

  private isCoolingDown(): boolean {
    return Date.now() < this.cooldownUntil;
  }

  private startCooldown(): void {
    this.cooldownUntil = Date.now() + contactConfig.limits.cooldownMs;
  }

  /** Development only: a missing key otherwise looks like a network fault. */
  private warnMissingKey(): void {
    if (!environment.production) {
      console.warn(
        '[PLINT forms] No Web3Forms access key is set. Add web3formsKey to src/environments/environment.ts, or the waitlist key to web3formsWaitlistKey.',
      );
    }
  }

  /** Development only: the auto-response is a dashboard setting, not a field. */
  private noteAutoResponse(): void {
    if (!environment.production) {
      console.info(
        '[PLINT forms] waitlistAutoResponse is on. Web3Forms documents no request field for it: enable the autoresponder in the form settings in the Web3Forms dashboard, on a plan that includes it.',
      );
    }
  }
}
