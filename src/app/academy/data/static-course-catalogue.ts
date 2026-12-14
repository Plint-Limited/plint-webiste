import { Injectable } from '@angular/core';
import { courseCategories, courses } from '../content/categories';
import type { CourseCategory, CourseSummary } from '../models';
import { CourseCatalogue } from './course-catalogue';

/** Reads the typed content files. Provided in the Academy route providers. */
@Injectable()
export class StaticCourseCatalogue extends CourseCatalogue {
  override getCategories(): readonly CourseCategory[] {
    return courseCategories;
  }

  override getCourses(): readonly CourseSummary[] {
    return courses;
  }
}
