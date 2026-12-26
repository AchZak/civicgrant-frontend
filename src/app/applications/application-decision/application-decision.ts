import { Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { Detail } from '../../shared/detail/detail';
import { Decision } from '../applications-api';
import { rejectionGroundKey } from '../rejection-ground';

@Component({
  imports: [TranslocoDirective, BrusselsDatePipe, Detail],
  selector: 'app-application-decision',
  templateUrl: './application-decision.html',
})
export class ApplicationDecision {
  readonly decision = input.required<Decision>();

  protected readonly rejectionGroundKey = rejectionGroundKey;
}
