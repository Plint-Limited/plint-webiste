// DRAFT: requires review by PLINT LIMITED counsel before launch.

import type { LegalDocument } from './privacy';
import { siteConfig } from '../core/site.config';

export const termsOfUse: LegalDocument = {
  title: 'Terms of Use',
  updated: '11 December 2026',
  sections: [
    {
      heading: 'About these terms',
      paragraphs: [
        'These terms govern your use of www.plintlimited.com, the official website of PLINT LIMITED, a company incorporated in Nigeria under registration number 10027650. By using the website, you accept these terms.',
        'If you do not accept these terms, please do not use the website.',
      ],
    },
    {
      heading: 'Using this website',
      paragraphs: [
        'You may use this website to learn about PLINT LIMITED and to contact us.',
        'You must not use the website in a way that is unlawful, that interferes with its operation, or that attempts to gain access to systems or information you are not authorised to access. You must not scrape or republish substantial parts of the website, or introduce malicious code.',
      ],
    },
    {
      heading: 'Information on this website',
      paragraphs: [
        'The information on this website is provided for general information about our company. It is not legal, financial, tax or professional advice, and it is not an offer or a solicitation.',
        'We take care to keep our company details accurate, including our name, registration number and legal structure. We may correct or update information at any time without notice.',
        'We do not guarantee that the website will always be available or free from errors.',
      ],
    },
    {
      heading: 'Intellectual property',
      paragraphs: [
        'The PLINT LIMITED name, logo and the content of this website belong to PLINT LIMITED unless stated otherwise.',
        'You may view and print pages for your own reference. You may not use our name, logo or content for commercial purposes without our written permission.',
      ],
    },
    {
      heading: 'Enquiries and communications',
      paragraphs: [
        'Sending an enquiry through this website does not create a contract, a client relationship or any obligation on our part.',
        'Please do not send confidential or sensitive information through the enquiry form.',
        'We aim to reply to enquiries during normal business hours, but we do not monitor messages continuously.',
      ],
    },
    {
      heading: 'Links to other websites',
      paragraphs: [
        'This website may link to websites we do not control. We are not responsible for their content or their privacy practices.',
      ],
    },
    {
      heading: 'Limitation of liability',
      paragraphs: [
        'To the extent permitted by Nigerian law, PLINT LIMITED is not liable for any indirect or consequential loss arising from your use of this website or your reliance on its content.',
        'Nothing in these terms limits liability that cannot be limited by law, including liability for fraud or for death or personal injury caused by negligence.',
      ],
    },
    {
      heading: 'Privacy',
      paragraphs: [
        'Our Privacy Policy explains how we handle personal information collected through this website. It forms part of these terms.',
      ],
    },
    {
      heading: 'Governing law',
      paragraphs: [
        'These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Nigeria have jurisdiction over any dispute arising from them.',
      ],
    },
    {
      heading: 'Changes to these terms',
      paragraphs: [
        'We may change these terms from time to time. The date at the top of this document shows when they were last updated. Continuing to use the website after a change means you accept the updated terms.',
      ],
    },
    {
      heading: 'How to contact us',
      paragraphs: [`Questions about these terms can be sent to ${siteConfig.email}.`],
    },
  ],
};
