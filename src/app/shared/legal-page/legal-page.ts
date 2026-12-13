import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { LegalDocument } from '../../content/privacy';

/**
 * One readable layout for the Privacy Policy and Terms of Use. All copy,
 * headings and dates come from the legal content file.
 */
@Component({
  selector: 'app-legal-page',
  templateUrl: './legal-page.html',
  styleUrl: './legal-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalPage {
  readonly document = input.required<LegalDocument>();
}
