import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { footerCopy, footerNav } from '../../content/copy';
import { services } from '../../content/services';
import { siteConfig } from '../../core/site.config';
import { PlintMark } from '../../shared/plint-mark/plint-mark';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, PlintMark],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  protected readonly siteConfig = siteConfig;
  protected readonly copy = footerCopy;
  protected readonly companyLinks = footerNav;
  protected readonly services = services;
  protected readonly year = new Date().getFullYear();
  protected readonly mailto = `mailto:${siteConfig.email}`;
  protected readonly websiteLabel = siteConfig.website.replace(/^https?:\/\//, '');
}
