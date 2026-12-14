import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { CourseIconKey } from '../../models';

/**
 * Lucide outlines (ISC licence), 24 px grid and 1.5 px stroke, drawn inline so
 * no icon font or sprite is needed.
 */
@Component({
  selector: 'app-academy-category-icon',
  templateUrl: './academy-category-icon.html',
  styleUrl: './academy-category-icon.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
  },
})
export class AcademyCategoryIcon {
  readonly iconKey = input.required<CourseIconKey>();
}
