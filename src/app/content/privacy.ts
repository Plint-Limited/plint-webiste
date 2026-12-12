// DRAFT: requires review by PLINT LIMITED counsel before launch.

import { siteConfig } from '../core/site.config';

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface LegalDocument {
  readonly title: string;
  readonly updated: string;
  readonly sections: readonly LegalSection[];
}

export const privacyPolicy: LegalDocument = {
  title: 'Privacy Policy',
  updated: '11 December 2026',
  sections: [
    {
      heading: 'Who we are',
      paragraphs: [
        'PLINT LIMITED is a private company limited by shares, incorporated in the Federal Republic of Nigeria under registration number 10027650. For the purposes of the Nigeria Data Protection Act 2023, we are the data controller for personal information collected through this website.',
      ],
    },
    {
      heading: 'What this policy covers',
      paragraphs: [
        'This policy explains how we handle personal information when you visit www.plintlimited.com or send an enquiry through the form on this website. It does not cover other websites, including any website you reach through a link from this site.',
        'This policy is written in plain English. It applies alongside the Nigeria Data Protection Act 2023 and other laws that apply to us.',
      ],
    },
    {
      heading: 'Information we collect',
      paragraphs: [
        'We collect only what you choose to send through the enquiry form: your full name, email address, subject and message.',
        'When you submit the form, our hosting and email providers may also process limited technical information such as your IP address, browser type and the time of your request. We use this information to deliver the enquiry, prevent spam and abuse, and keep the website secure.',
        'We do not use the form to collect sensitive personal data. Please do not include sensitive information in your message.',
        'We do not use cookies for analytics, advertising or tracking on this website.',
      ],
    },
    {
      heading: 'Why we use your information',
      paragraphs: [
        'We use your details to reply to your enquiry, to understand what you are asking about, and to keep a record of the correspondence.',
        'Under the Nigeria Data Protection Act 2023, we rely on our legitimate interest in responding to business and institutional enquiries, and on your consent where the law requires it. You can withdraw consent at any time by contacting us.',
        'We do not use your information for marketing, and we do not sell it.',
      ],
    },
    {
      heading: 'How long we keep your information',
      paragraphs: [
        'We keep enquiry records for 24 months from our last contact with you. After that we delete them or anonymise them so that they no longer identify you.',
        'If an enquiry leads to a contract or an ongoing business relationship, we may keep the relevant records for as long as that relationship continues and for any period required by Nigerian law.',
        'We may keep a minimal record of a request to delete your information so that we can honour it.',
      ],
    },
    {
      heading: 'Who we share your information with',
      paragraphs: [
        'We share information only where it is necessary: with the hosting and email delivery providers that operate this website and send our mail, with professional advisers where required, and with public authorities where the law requires it.',
        'Our providers act on our instructions and are required to protect the information they handle. We do not sell personal information to anyone.',
      ],
    },
    {
      heading: 'How we protect your information',
      paragraphs: [
        'We use encryption in transit, restricted access to enquiry records, server-side validation and rate limiting to protect the information you send us.',
        'No method of transmission or storage is completely secure. If a breach affects your personal information, we will notify you and the Nigeria Data Protection Commission where the law requires it.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'Under the Nigeria Data Protection Act 2023, you have the right to be informed about how your information is used, to access it, to ask us to correct it, and to ask us to delete it.',
        'You can also ask us to restrict or object to certain processing, request a copy of your information in a portable format, and withdraw any consent you have given.',
        `To make a request, email ${siteConfig.email}. We will respond within 30 days. We may need to confirm your identity before we act on your request.`,
        'If you are not satisfied with our response, you can complain to the Nigeria Data Protection Commission.',
      ],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        'We may update this policy when our practices or the law change. The date at the top of this document shows when it was last reviewed.',
      ],
    },
    {
      heading: 'How to contact us',
      paragraphs: [
        `Questions about this policy or your personal information can be sent to ${siteConfig.email}. You can also reach us through the enquiry form on this website.`,
      ],
    },
  ],
};
