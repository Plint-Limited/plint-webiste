export type CourseIconKey =
  | 'code'
  | 'sparkles'
  | 'shield'
  | 'chart'
  | 'pen-tool'
  | 'megaphone'
  | 'cloud'
  | 'briefcase'
  | 'laptop'
  | 'bot';

export interface CourseCategory {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly summary: string;
  readonly iconKey: CourseIconKey;
}
