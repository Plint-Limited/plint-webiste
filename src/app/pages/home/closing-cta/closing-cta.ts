import { ChangeDetectionStrategy, Component } from '@angular/core';
import { homeSections, primaryAction } from '../../../content/copy';
import { Button } from '../../../shared/button/button';
import { RevealDirective } from '../../../shared/reveal.directive';

@Component({
  selector: 'app-closing-cta',
  imports: [Button, RevealDirective],
  templateUrl: './closing-cta.html',
  styleUrl: './closing-cta.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClosingCta {
  protected readonly copy = homeSections;
  protected readonly action = primaryAction;
}
