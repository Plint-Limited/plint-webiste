import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../../shared/reveal.directive';
import { SectionHeading } from '../../../shared/section-heading/section-heading';
import { AcademyCategories } from '../../components/academy-categories/academy-categories';
import { AcademyRoadmap } from '../../components/academy-roadmap/academy-roadmap';
import { AcademyWaitlist } from '../../components/academy-waitlist/academy-waitlist';
import { academyCopy } from '../../content/academy';
import { AcademyHero } from './academy-hero/academy-hero';

@Component({
  selector: 'app-academy-landing',
  imports: [
    AcademyHero,
    AcademyRoadmap,
    AcademyCategories,
    AcademyWaitlist,
    RevealDirective,
    SectionHeading,
  ],
  templateUrl: './academy-landing.html',
  styleUrl: './academy-landing.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademyLanding {
  protected readonly audience = academyCopy.audience;
  protected readonly closing = academyCopy.closing;
}
