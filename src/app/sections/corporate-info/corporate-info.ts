import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-corporate-info',
  templateUrl: './corporate-info.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CorporateInfo {}
