import type { CourseCategory, CourseSummary } from '../models';

/**
 * The only way components read Academy data. A future HTTP catalogue replaces
 * StaticCourseCatalogue behind this class without a UI change.
 */
export abstract class CourseCatalogue {
  abstract getCategories(): readonly CourseCategory[];
  abstract getCourses(): readonly CourseSummary[];
}
