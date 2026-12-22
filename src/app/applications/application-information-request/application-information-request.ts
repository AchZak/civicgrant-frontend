import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { LastDayPipe } from '../../funding-calls/last-day-pipe';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { Detail } from '../../shared/detail/detail';
import { Application, InformationRequest } from '../applications-api';
import { isReplyAwaited } from '../information-request';

@Component({
  imports: [TranslocoDirective, BrusselsDatePipe, Detail, LastDayPipe],
  selector: 'app-application-information-request',
  templateUrl: './application-information-request.html',
})
export class ApplicationInformationRequest {
  readonly application = input.required<Application>();
  readonly request = input.required<InformationRequest>();

  protected readonly awaited = computed(() => isReplyAwaited(this.application()));
}
