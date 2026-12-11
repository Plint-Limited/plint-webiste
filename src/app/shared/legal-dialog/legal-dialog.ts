import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-legal-dialog',
  templateUrl: './legal-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class LegalDialog {}
