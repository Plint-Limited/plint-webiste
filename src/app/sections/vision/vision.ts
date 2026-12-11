import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-vision',
  templateUrl: './vision.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class Vision {}
