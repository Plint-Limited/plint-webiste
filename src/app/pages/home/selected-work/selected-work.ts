import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { homeSections } from '../../../content/copy';
import { workItems } from '../../../content/work';
import { RevealDirective } from '../../../shared/reveal.directive';
import { SectionHeading } from '../../../shared/section-heading/section-heading';

/**
 * Renders nothing until the client supplies approved work. No placeholder
 * projects, no empty section.
 */
@Component({
  selector: 'app-selected-work',
  imports: [RouterLink, RevealDirective, SectionHeading],
  templateUrl: './selected-work.html',
  styleUrl: './selected-work.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectedWork {
  protected readonly copy = homeSections;
  protected readonly items = workItems;
}
