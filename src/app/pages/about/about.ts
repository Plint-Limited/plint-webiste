import { ChangeDetectionStrategy, Component } from '@angular/core';
import { aboutCopy } from '../../content/copy';
import { coreValues } from '../../content/values';
import { siteConfig } from '../../core/site.config';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly copy = aboutCopy;
  protected readonly values = coreValues;
  protected readonly siteConfig = siteConfig;
  protected readonly mailto = `mailto:${siteConfig.email}`;
  protected readonly slogan = siteConfig.slogan;
  protected readonly websiteLabel = siteConfig.website.replace(/^https?:\/\//, '');
}
