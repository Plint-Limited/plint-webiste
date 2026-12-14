import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ACADEMY_BASE_PATH } from '../../../academy/academy.config';
import { academyTeaser } from '../../../content/copy';
import { Button } from '../../../shared/button/button';
import { RevealDirective } from '../../../shared/reveal.directive';

@Component({
  selector: 'app-academy-teaser',
  imports: [Button, RevealDirective],
  templateUrl: './academy-teaser.html',
  styleUrl: './academy-teaser.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademyTeaser {
  protected readonly copy = academyTeaser;
  protected readonly academyPath = ACADEMY_BASE_PATH;
}
