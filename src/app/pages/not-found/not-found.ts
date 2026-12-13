import { ChangeDetectionStrategy, Component } from '@angular/core';
import { notFoundCopy } from '../../content/copy';
import { layers } from '../../content/layers';
import { Button } from '../../shared/button/button';
import { LayerStack } from '../../shared/layer-stack/layer-stack';

@Component({
  selector: 'app-not-found',
  imports: [Button, LayerStack],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  protected readonly copy = notFoundCopy;
  protected readonly layers = layers;
}
