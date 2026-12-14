// DRAFT: requires review by PLINT LIMITED counsel before launch.

export type LegalSectionLevel = 2 | 3;

export interface LegalSection {
  readonly heading: string;
  readonly level: LegalSectionLevel;
  readonly paragraphs: readonly string[];
  readonly items: readonly string[];
}

export interface LegalContact {
  readonly heading: string;
  readonly before: string;
  readonly email: string;
  readonly after: string;
}

export interface LegalDocument {
  readonly title: string;
  readonly intro: string;
  readonly updatedLabel: string;
  readonly updated: string;
  readonly updatedIso: string;
  readonly sections: readonly LegalSection[];
  readonly contact: LegalContact;
}

const contact: LegalContact = {
  heading: 'Contact us',
  before: 'Questions about this policy or your information? Email ',
  email: 'info@plintlimited.com',
  after: '. We will answer as soon as we reasonably can.',
};

export const privacyPolicy: LegalDocument = {
  title: 'Privacy Policy',
  intro:
    'This policy explains how PLINT LIMITED collects and uses personal information when you visit this website, send us a project enquiry or join the PLINT Academy waitlist. We are the controller of that information.',
  updatedLabel: 'Last updated',
  updated: '13 December 2026',
  updatedIso: '2026-12-13',
  sections: [
    {
      heading: 'Who we are',
      level: 2,
      paragraphs: [
        'PLINT LIMITED is a Nigerian company with registration number RC 10027650. Our registered office and business contact details can be requested from info@plintlimited.com.',
        'We handle personal information in line with the Nigeria Data Protection Act 2023 (NDPA) and other laws that apply to us. In this policy, “personal information” means information that identifies you or can be linked to you.',
      ],
      items: [],
    },
    {
      heading: 'Information we collect',
      level: 2,
      paragraphs: [
        'Most of the information we hold comes from you. A small amount of technical information is created when your browser loads the site.',
      ],
      items: [],
    },
    {
      heading: 'Information you send us',
      level: 3,
      paragraphs: [
        'When you use the contact form, we collect your full name, email address, optional company and phone number, the service and budget you select, your timeline, and your message. We need this information to understand your enquiry and reply to you.',
        'An enquiry can also reach us by WhatsApp, by phone or by email. When you use those channels, you send us information directly, and the provider of that service processes it under its own terms and privacy policy. We still handle the information we receive under this policy.',
        'Please do not send sensitive personal information, passwords, financial account details, or confidential material through the form. If you send information about another person, you confirm that you have the right to share it.',
      ],
      items: [],
    },
    {
      heading: 'PLINT Academy waitlist',
      level: 3,
      paragraphs: [
        'When you join the PLINT Academy waitlist, we collect your full name, email address, the course categories you select, the role you choose (learner, instructor or organisation) and an optional WhatsApp or phone number. Your name and email address are required; the other fields are optional.',
        'We use this information only to tell you about PLINT Academy and its courses. We do not use it for advertising, and we do not add you to any other mailing list. The waitlist is delivered through Web3Forms in the same way as the contact form, and the same retention and rights rules apply.',
        'You can ask us to remove you from the waitlist at any time by emailing info@plintlimited.com. We will stop sending waitlist updates after that.',
      ],
      items: [],
    },
    {
      heading: 'Technical information',
      level: 3,
      paragraphs: [
        'Our hosting provider may process limited technical information when you load the site, such as your IP address, browser type, the page requested and the time of the request. This information helps deliver the site, keep it secure and diagnose faults.',
        'This site does not use advertising cookies or analytics cookies. We do not build a profile of your browsing activity.',
      ],
      items: [],
    },
    {
      heading: 'Why we use your information',
      level: 2,
      paragraphs: [
        'We use personal information to answer your enquiry, discuss a possible project, prepare a proposal, manage a working relationship, keep required business records, and protect the site and our systems.',
        'Under the NDPA, we rely on one or more of these bases: taking steps at your request before a contract, performing a contract, our legitimate interests in running and developing our business, your consent where we ask for it, and compliance with a legal obligation.',
      ],
      items: [],
    },
    {
      heading: 'How the forms are delivered',
      level: 2,
      paragraphs: [
        'The contact form and the Academy waitlist are delivered through Web3Forms, a third-party form-delivery service. When you submit either form, your information is sent to Web3Forms and forwarded to the PLINT LIMITED mailbox at info@plintlimited.com.',
        'Web3Forms processes the submission on our behalf so that the message can reach us. It may process information outside Nigeria. Where information is transferred across borders, we rely on the safeguards and transfer rules set by the NDPA and take reasonable steps to protect it.',
        'We do not sell your personal information. We share it only with service providers that help us run the site and respond to enquiries, with professional advisers where needed, or with a public authority when the law requires it.',
      ],
      items: [],
    },
    {
      heading: 'How long we keep it',
      level: 2,
      paragraphs: [
        'We keep project enquiries for up to 24 months after our last contact, unless a project, a legal claim, or a legal obligation requires us to keep them longer. If an enquiry becomes a project, we keep the related business records for the life of the relationship and for any period required by law.',
        'When information is no longer needed, we delete it or remove the details that identify you. Technical logs are kept only for the short period our hosting provider needs them for security and operations.',
      ],
      items: [],
    },
    {
      heading: 'Your rights',
      level: 2,
      paragraphs: [
        'The NDPA gives you rights over your personal information. These include the right to be informed, to access your information, to correct it, to request deletion, to restrict or object to certain processing, to withdraw consent where processing relies on consent, and to receive a copy of information you provided in a portable form.',
        'To use a right, email info@plintlimited.com. We may ask for proof of identity so that we do not disclose information to the wrong person. We will respond within the period required by the NDPA.',
        'If you are not satisfied with our response, you may complain to the Nigeria Data Protection Commission (NDPC). You can also contact us first so that we have a chance to resolve the issue.',
      ],
      items: [],
    },
    {
      heading: 'How we protect your information',
      level: 2,
      paragraphs: [
        'We use reasonable technical and organisational measures to protect personal information. These include encrypted connections to this site, access controls on the company mailbox, and limiting access to people who need it for their work.',
        'No method of transmission or storage is completely secure. If a breach affects your rights, we will notify the NDPC and affected people when the NDPA requires it.',
      ],
      items: [],
    },
    {
      heading: 'Children',
      level: 2,
      paragraphs: [
        'This site is intended for business use by adults. It is not directed at children under 18. If you believe a child has sent personal information, contact us and we will delete it.',
      ],
      items: [],
    },
    {
      heading: 'Changes to this policy',
      level: 2,
      paragraphs: [
        'We may update this policy when our services, providers or legal duties change. The date at the top of this page shows the latest version. Please check this page before you send new information.',
      ],
      items: [],
    },
  ],
  contact,
};
