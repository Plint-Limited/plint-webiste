import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { CorporateInfo } from './sections/corporate-info/corporate-info';
import { Hero } from './sections/hero/hero';
import { Vision } from './sections/vision/vision';
import { SiteFooter } from './layout/site-footer/site-footer';
import { SiteHeader } from './layout/site-header/site-header';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, Hero, About, Vision, CorporateInfo, Contact, SiteFooter],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
