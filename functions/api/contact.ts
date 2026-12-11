export interface ContactRequest {
  readonly fullName: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
  readonly honeypot: string;
  readonly startedAt: number;
}

export interface ContactSuccessResponse {
  readonly ok: true;
}

export interface ContactErrorResponse {
  readonly ok: false;
  readonly error: string;
}

export type ContactResponse = ContactSuccessResponse | ContactErrorResponse;
