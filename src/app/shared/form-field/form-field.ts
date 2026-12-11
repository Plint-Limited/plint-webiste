import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-form-field',
  templateUrl: './form-field.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class FormField {}
