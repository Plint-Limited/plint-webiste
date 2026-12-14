import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../../shared/reveal.directive';
import { SectionHeading } from '../../../shared/section-heading/section-heading';
import { academyCopy } from '../../content/academy';

@Component({
  selector: 'app-academy-roadmap',
  imports: [RevealDirective, SectionHeading],
  templateUrl: './academy-roadmap.html',
  styleUrl: './academy-roadmap.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademyRoadmap {
  protected readonly copy = academyCopy.roadmap;
}
