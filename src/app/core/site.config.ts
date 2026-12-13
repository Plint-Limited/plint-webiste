export interface SiteConfig {
  readonly name: string;
  readonly legalName: string;
  readonly rcNumber: string;
  readonly email: string;
  readonly website: string;
  readonly slogan: string;
  readonly registeredAddress: string | null;
}

export const siteConfig: SiteConfig = {
  name: 'PLINT',
  legalName: 'PLINT LIMITED',
  rcNumber: '10027650',
  email: 'info@plintlimited.com',
  website: 'https://www.plintlimited.com',
  slogan: 'ANCHOR | INNOVATE | EVOLVE',
  registeredAddress: null,
};
