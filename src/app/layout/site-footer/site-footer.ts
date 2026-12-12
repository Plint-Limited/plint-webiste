import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LegalDialog } from '../../shared/legal-dialog/legal-dialog';
import { privacyPolicy } from '../../content/privacy';
import { termsOfUse } from '../../content/terms';
import { siteConfig } from '../../core/site.config';

@Component({
  selector: 'app-site-footer',
  imports: [LegalDialog],
  templateUrl: './site-footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  protected readonly siteConfig = siteConfig;
  protected readonly privacyPolicy = privacyPolicy;
  protected readonly termsOfUse = termsOfUse;
  protected readonly year = new Date().getFullYear();
}
