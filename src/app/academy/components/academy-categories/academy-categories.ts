import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RevealDirective } from '../../../shared/reveal.directive';
import { CourseCatalogue } from '../../data/course-catalogue';
import { academyCopy } from '../../content/academy';
import { AcademyCategoryIcon } from '../academy-category-icon/academy-category-icon';

@Component({
  selector: 'app-academy-categories',
  imports: [AcademyCategoryIcon, RevealDirective],
  templateUrl: './academy-categories.html',
  styleUrl: './academy-categories.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademyCategories {
  private readonly catalogue = inject(CourseCatalogue);

  protected readonly copy = academyCopy.categories;
  protected readonly categories = this.catalogue.getCategories();
}
