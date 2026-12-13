import { ChangeDetectionStrategy, Component } from '@angular/core';
import { termsOfUse } from '../../content/terms';
import { LegalPage } from '../../shared/legal-page/legal-page';

@Component({
  selector: 'app-terms',
  imports: [LegalPage],
  templateUrl: './terms.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Terms {
  protected readonly document = termsOfUse;
}
