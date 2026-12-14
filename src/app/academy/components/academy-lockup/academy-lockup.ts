import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PlintMark } from '../../../shared/plint-mark/plint-mark';
import { academyCopy } from '../../content/academy';

/** PlintMark emblem plus the tracked PLINT ACADEMY lockup text. */
@Component({
  selector: 'app-academy-lockup',
  imports: [PlintMark],
  templateUrl: './academy-lockup.html',
  styleUrl: './academy-lockup.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademyLockup {
  protected readonly label = academyCopy.brand.lockupLabel;
}
