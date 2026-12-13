import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { layers, type LayerId } from '../../content/layers';
import { services, servicesPageCopy } from '../../content/services';
import { ClosingCta } from '../home/closing-cta/closing-cta';
import { LayerStack } from '../../shared/layer-stack/layer-stack';
import { RevealDirective } from '../../shared/reveal.directive';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'app-service-detail',
  imports: [RouterLink, ClosingCta, LayerStack, NotFound, RevealDirective],
  templateUrl: './service-detail.html',
  styleUrl: './service-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceDetail {
  readonly slug = input.required<string>();

  protected readonly copy = servicesPageCopy;
  protected readonly layers = layers;

  protected readonly service = computed(
    () => services.find((entry) => entry.slug === this.slug()) ?? null,
  );

  protected readonly stackLabel = computed(() => {
    const service = this.service();

    if (!service) {
      return this.copy.stackHeading;
    }

    return `${this.copy.stackHeading}: ${this.layerNames(service.layers)}`;
  });

  private layerNames(ids: readonly LayerId[]): string {
    return ids
      .map((id) => this.layers.find((layer) => layer.id === id)?.name)
      .filter((name): name is string => !!name)
      .join(', ');
  }
}
