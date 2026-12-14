import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AcademyTeaser } from './academy-teaser/academy-teaser';
import { ClosingCta } from './closing-cta/closing-cta';
import { Hero } from './hero/hero';
import { ProcessSection } from './process-section/process-section';
import { SelectedWork } from './selected-work/selected-work';
import { ServicesBento } from './services-bento/services-bento';
import { ToolkitStrip } from './toolkit-strip/toolkit-strip';
import { WhatWeDo } from './what-we-do/what-we-do';
import { WhyPlint } from './why-plint/why-plint';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    ToolkitStrip,
    WhatWeDo,
    ServicesBento,
    ProcessSection,
    WhyPlint,
    AcademyTeaser,
    SelectedWork,
    ClosingCta,
  ],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
