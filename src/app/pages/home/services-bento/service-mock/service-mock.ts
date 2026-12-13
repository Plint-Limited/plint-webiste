import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type ServiceMockVariant = 'dashboard' | 'phone' | 'pipeline' | 'chat' | 'table';

/**
 * Small abstract interface drawings for the service cards. Decorative only;
 * every mark is drawn with SVG shapes and token colours, never an image.
 */
@Component({
  selector: 'app-service-mock',
  templateUrl: './service-mock.html',
  styleUrl: './service-mock.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceMock {
  readonly variant = input.required<ServiceMockVariant>();
}
