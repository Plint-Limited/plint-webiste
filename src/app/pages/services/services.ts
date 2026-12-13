import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { layers, type LayerId } from '../../content/layers';
import { services, servicesPageCopy, type Service } from '../../content/services';
import { LayerStack } from '../../shared/layer-stack/layer-stack';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-services',
  imports: [RouterLink, LayerStack, RevealDirective],
  templateUrl: './services.html',
  styleUrl: './services.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services {
  protected readonly copy = servicesPageCopy;
  protected readonly services = services;
  protected readonly layers = layers;

  protected stackLabel(service: Service): string {
    return `${this.copy.stackHeading}: ${this.layerNames(service.layers)}`;
  }

  private layerNames(ids: readonly LayerId[]): string {
    return ids
      .map((id) => this.layers.find((layer) => layer.id === id)?.name)
      .filter((name): name is string => !!name)
      .join(', ');
  }
}
