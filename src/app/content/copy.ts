export interface SiteCopy {
  readonly slogan: string;
  readonly tagline: string;
  readonly hero: {
    readonly heading: string;
    readonly introduction: string;
    readonly primaryAction: string;
  };
  readonly about: {
    readonly heading: string;
    readonly lead: string;
    readonly body: string;
  };
  readonly vision: {
    readonly label: string;
    readonly statement: string;
  };
  readonly mission: {
    readonly label: string;
    readonly statement: string;
  };
  readonly philosophy: {
    readonly label: string;
    readonly statement: string;
  };
  readonly contact: {
    readonly heading: string;
  };
}

export const siteCopy: SiteCopy | null = null;
