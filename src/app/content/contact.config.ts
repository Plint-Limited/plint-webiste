export interface ContactLimits {
  readonly messageMin: number;
  readonly messageMax: number;
  readonly minFillMs: number;
  readonly cooldownMs: number;
  readonly timeoutMs: number;
}

export interface ContactConfig {
  readonly subjectPrefix: string;
  readonly needs: readonly string[];
  readonly budgets: readonly string[];
  readonly timelines: readonly string[];
  readonly limits: ContactLimits;
}

export const contactConfig: ContactConfig = {
  subjectPrefix: 'New project enquiry from',
  needs: [
    'Custom software',
    'Web or mobile app',
    'Cloud and DevOps',
    'AI and automation',
    'Enterprise system',
    'Something else',
  ],
  budgets: [
    'Not sure yet',
    'Under ₦1,000,000',
    '₦1,000,000 to ₦2,500,000',
    '₦2,500,000 to ₦5,000,000',
    '₦5,000,000 to ₦10,000,000',
    'Above ₦10,000,000',
  ],
  timelines: ['As soon as possible', '1 to 3 months', '3 to 6 months', 'Flexible'],
  limits: {
    messageMin: 10,
    messageMax: 3000,
    minFillMs: 3000,
    cooldownMs: 30000,
    timeoutMs: 15000,
  },
};

export interface ContactCopy {
  readonly intro: string;
  readonly formLabel: string;
  readonly honeypotLabel: string;
  readonly labels: {
    readonly address: string;
  };
  readonly channelsLabel: string;
  readonly progressLabel: string;
  readonly stepCounter: string;
  readonly steps: readonly {
    readonly label: string;
    readonly heading: string;
  }[];
  readonly next: string;
  readonly back: string;
  readonly submit: string;
  readonly sending: string;
  readonly serviceLegend: string;
  readonly fieldLabels: {
    readonly budget: string;
    readonly timeline: string;
    readonly name: string;
    readonly email: string;
    readonly company: string;
    readonly phone: string;
    readonly message: string;
  };
  readonly selectPlaceholders: {
    readonly budget: string;
    readonly timeline: string;
  };
  readonly hints: {
    readonly message: string;
  };
  readonly errors: {
    readonly need: string;
    readonly budget: string;
    readonly timeline: string;
    readonly name: string;
    readonly emailRequired: string;
    readonly emailInvalid: string;
    readonly messageRequired: string;
    readonly messageMin: string;
    readonly messageMax: string;
  };
  readonly success: {
    readonly heading: string;
    readonly body: string;
    readonly whatsappLead: string;
    readonly whatsappLabel: string;
    readonly tail: string;
  };
  readonly error: {
    readonly lead: string;
    readonly mid: string;
    readonly whatsappLabel: string;
    readonly tail: string;
  };
}

export const contactCopy: ContactCopy = {
  intro:
    'Tell us what you need. Reach us on WhatsApp, by phone or by email, or send the form.',
  formLabel: 'Project enquiry form',
  honeypotLabel: 'Leave this field empty',
  labels: {
    address: 'Registered address',
  },
  channelsLabel: 'Ways to reach us',
  progressLabel: 'Form progress',
  stepCounter: 'Step {current} of {total}',
  steps: [
    { label: 'Need', heading: 'What do you need?' },
    { label: 'Scope', heading: 'Scope' },
    { label: 'Details', heading: 'Details' },
  ],
  next: 'Next',
  back: 'Back',
  submit: 'Send enquiry',
  sending: 'Sending…',
  serviceLegend: 'Service',
  fieldLabels: {
    budget: 'Budget',
    timeline: 'Timeline',
    name: 'Full name',
    email: 'Email address',
    company: 'Company (optional)',
    phone: 'Phone number (optional)',
    message: 'Message',
  },
  selectPlaceholders: {
    budget: 'Select a budget',
    timeline: 'Select a timeline',
  },
  hints: {
    message: '10 to 3000 characters.',
  },
  errors: {
    need: 'Choose what you need.',
    budget: 'Choose a budget range.',
    timeline: 'Choose a timeline.',
    name: 'Enter your full name.',
    emailRequired: 'Enter your email address.',
    emailInvalid: 'Enter a valid email address.',
    messageRequired: 'Enter a message.',
    messageMin: 'Use at least 10 characters.',
    messageMax: 'Use 3000 characters or fewer.',
  },
  success: {
    heading: 'Enquiry sent.',
    body: 'We will reply to the email address you provided.',
    whatsappLead: 'Need a faster reply? ',
    whatsappLabel: 'Message us on WhatsApp',
    tail: '.',
  },
  error: {
    lead: 'Your enquiry was not sent. Check your connection and try again, or email ',
    mid: ', or message us on ',
    whatsappLabel: 'WhatsApp',
    tail: '.',
  },
};
