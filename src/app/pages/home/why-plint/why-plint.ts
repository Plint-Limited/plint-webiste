import { ChangeDetectionStrategy, Component } from '@angular/core';
import { homeSections } from '../../../content/copy';
import { principles } from '../../../content/principles';
import { RevealDirective } from '../../../shared/reveal.directive';
import { SectionHeading } from '../../../shared/section-heading/section-heading';

@Component({
  selector: 'app-why-plint',
  imports: [RevealDirective, SectionHeading],
  templateUrl: './why-plint.html',
  styleUrl: './why-plint.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyPlint {
  protected readonly copy = homeSections;
  protected readonly principles = principles;
}
