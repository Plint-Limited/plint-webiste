import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from '../reveal.directive';

/**
 * One heading style for every Home section: an h2 and an optional intro.
 * The two parts reveal together with the standard 80 ms stagger.
 */
@Component({
  selector: 'app-section-heading',
  imports: [RevealDirective],
  templateUrl: './section-heading.html',
  styleUrl: './section-heading.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeading {
  readonly heading = input.required<string>();
  readonly intro = input('');
  readonly headingId = input('');
}
