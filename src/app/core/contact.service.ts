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
  readonly interests: string;
  readonly role: string;
  readonly phone: string;
  readonly botcheck: string;
}

export type ContactSubmitResult =
  | { readonly success: true }
  | {
      readonly success: false;
      readonly reason: 'network' | 'timeout' | 'response' | 'cooldown';
    };

const ENDPOINT = 'https://api.web3forms.com/submit';
const ACADEMY_WAITLIST_SUBJECT = 'Academy waitlist signup';
const ACADEMY_WAITLIST_FORM = 'academy-waitlist';

/**
 * Delivers both site forms to Web3Forms. The contact form and the Academy
 * waitlist share the honeypot, minimum fill time, timeout and cooldown rules.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private cooldownUntil = 0;

  async submit(enquiry: ContactEnquiry, elapsedMs: number): Promise<ContactSubmitResult> {
    return this.send(
      {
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
      enquiry.botcheck,
      elapsedMs,
    );
  }

  async submitWaitlist(
    signup: AcademyWaitlistSignup,
    elapsedMs: number,
  ): Promise<ContactSubmitResult> {
    return this.send(
      {
        subject: ACADEMY_WAITLIST_SUBJECT,
        from_name: signup.name,
        name: signup.name,
        email: signup.email,
        interests: signup.interests,
        role: signup.role,
        phone: signup.phone,
        form: ACADEMY_WAITLIST_FORM,
      },
      signup.botcheck,
      elapsedMs,
    );
  }

  private async send(
    fields: Readonly<Record<string, string>>,
    botcheck: string,
    elapsedMs: number,
  ): Promise<ContactSubmitResult> {
    if (botcheck.length > 0 || elapsedMs < contactConfig.limits.minFillMs) {
      this.startCooldown();
      return { success: true };
    }

    if (this.isCoolingDown()) {
      return { success: false, reason: 'cooldown' };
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
          access_key: environment.web3formsKey,
          ...fields,
          botcheck,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        return { success: false, reason: controller.signal.aborted ? 'timeout' : 'response' };
      }

      const payload: unknown = await response.json();

      if (!this.isSuccessPayload(payload)) {
        return { success: false, reason: 'response' };
      }

      this.startCooldown();
      return { success: true };
    } catch {
      return {
        success: false,
        reason: controller.signal.aborted ? 'timeout' : 'network',
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private isSuccessPayload(payload: unknown): payload is { success: true } {
    return (
      typeof payload === 'object' &&
      payload !== null &&
      (payload as Record<string, unknown>)['success'] === true
    );
  }

  private isCoolingDown(): boolean {
    return Date.now() < this.cooldownUntil;
  }

  private startCooldown(): void {
    this.cooldownUntil = Date.now() + contactConfig.limits.cooldownMs;
  }
}
