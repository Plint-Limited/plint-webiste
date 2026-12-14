export interface SiteConfig {
  readonly name: string;
  readonly legalName: string;
  readonly rcNumber: string;
  readonly email: string;
  readonly website: string;
  readonly slogan: string;
  readonly registeredAddress: string | null;
  readonly phoneDisplay: string;
  readonly phoneE164: string;
  readonly whatsappDigits: string;
  readonly whatsappMessage: string;
  readonly telHref: string;
  readonly whatsappHref: string;
}

export const siteConfig: SiteConfig = {
  name: 'PLINT',
  legalName: 'PLINT LIMITED',
  rcNumber: '10027650',
  email: 'info@plintlimited.com',
  website: 'https://www.plintlimited.com',
  slogan: 'ANCHOR | INNOVATE | EVOLVE',
  registeredAddress: null,
  phoneDisplay: '+234 705 090 3333',
  phoneE164: '+2347050903333',
  whatsappDigits: '2348085648548',
  whatsappMessage: 'Hello PLINT, I would like to discuss a project.',
  get telHref(): string {
    return `tel:${this.phoneE164}`;
  },
  get whatsappHref(): string {
    return `https://wa.me/${this.whatsappDigits}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
};
