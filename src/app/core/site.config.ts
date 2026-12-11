export interface HeroImage {
  readonly src: string;
  readonly alt: string;
}

export interface SiteConfig {
  readonly companyName: string;
  readonly rcNumber: string;
  readonly legalStructure: string;
  readonly country: string;
  readonly email: string;
  readonly websiteUrl: string;
  readonly slogan: string;
  readonly registeredAddress: string | null;
  readonly profilePdfUrl: string | null;
  readonly heroImage: HeroImage | null;
}

export const siteConfig: SiteConfig = {
  companyName: 'PLINT LIMITED',
  rcNumber: '10027650',
  legalStructure: 'Private Company Limited by Shares',
  country: 'Federal Republic of Nigeria',
  email: 'info@plintlimited.com',
  websiteUrl: 'https://www.plintlimited.com',
  slogan: 'ANCHOR | INNOVATE | EVOLVE',
  registeredAddress: null,
  profilePdfUrl: null,
  heroImage: null,
};
