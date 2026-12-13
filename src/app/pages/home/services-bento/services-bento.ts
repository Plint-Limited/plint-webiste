import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { homeSections } from '../../../content/copy';
import { services } from '../../../content/services';
import { RevealDirective } from '../../../shared/reveal.directive';
import { SectionHeading } from '../../../shared/section-heading/section-heading';
import { SpotlightDirective } from '../../../shared/spotlight.directive';
import { ServiceMock, type ServiceMockVariant } from './service-mock/service-mock';

const MOCKS: Readonly<Record<string, ServiceMockVariant>> = {
  'custom-software': 'dashboard',
  'web-and-mobile-apps': 'phone',
  'cloud-and-devops': 'pipeline',
  'ai-and-automation': 'chat',
  'enterprise-systems': 'table',
};

/**
 * Five service cards in a bento grid. On desktop the custom software card is
 * wide, the app card is large and tall, and the other three are standard.
 */
@Component({
  selector: 'app-services-bento',
  imports: [RouterLink, RevealDirective, SectionHeading, ServiceMock, SpotlightDirective],
  templateUrl: './services-bento.html',
  styleUrl: './services-bento.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesBento {
  protected readonly copy = homeSections;
  protected readonly services = services;

  protected mockFor(slug: string): ServiceMockVariant {
    return MOCKS[slug] ?? 'dashboard';
  }
}
