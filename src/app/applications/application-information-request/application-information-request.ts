import { Component, computed, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { LastDayPipe } from '../../funding-calls/last-day-pipe';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { Detail } from '../../shared/detail/detail';
import { Application, InformationRequest } from '../applications-api';
import { InformationReplyForm } from '../information-reply-form/information-reply-form';
import { isReplyAwaited } from '../information-request';

// Everyone who may open the application reads the question; its applicant answers it.
@Component({
  imports: [TranslocoDirective, BrusselsDatePipe, Detail, LastDayPipe, InformationReplyForm],
  selector: 'app-application-information-request',
  templateUrl: './application-information-request.html',
})
export class ApplicationInformationRequest {
  readonly application = input.required<Application>();
  readonly request = input.required<InformationRequest>();
  readonly canReply = input(false);
  readonly documentsChanged = output();
  readonly replied = output();

  protected readonly awaited = computed(() => isReplyAwaited(this.application()));
}
