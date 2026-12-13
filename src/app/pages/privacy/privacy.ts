import { ChangeDetectionStrategy, Component } from '@angular/core';
import { privacyPolicy } from '../../content/privacy';
import { LegalPage } from '../../shared/legal-page/legal-page';

@Component({
  selector: 'app-privacy',
  imports: [LegalPage],
  templateUrl: './privacy.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Privacy {
  protected readonly document = privacyPolicy;
}
