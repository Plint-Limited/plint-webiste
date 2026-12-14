export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export interface CourseSummary {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly categoryId: string;
  readonly level: CourseLevel;
  readonly summary: string;
}
