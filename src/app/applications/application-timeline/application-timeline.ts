import { Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Check } from '@primeicons/angular/check';
import { Clipboard } from '@primeicons/angular/clipboard';
import { Clock } from '@primeicons/angular/clock';
import { Envelope } from '@primeicons/angular/envelope';
import { FilePlus } from '@primeicons/angular/file-plus';
import { QuestionCircle } from '@primeicons/angular/question-circle';
import { Reply } from '@primeicons/angular/reply';
import { Send } from '@primeicons/angular/send';
import { Times } from '@primeicons/angular/times';
import { Timeline, TimelinePassThrough } from 'primeng/timeline';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { HistoryEntry } from '../applications-api';
import { historyStepKey } from '../history-step';

@Component({
  imports: [
    TranslocoDirective,
    Check,
    Clipboard,
    Clock,
    Envelope,
    FilePlus,
    QuestionCircle,
    Reply,
    Send,
    Times,
    Timeline,
    BrusselsDatePipe,
  ],
  selector: 'app-application-timeline',
  templateUrl: './application-timeline.html',
})
export class ApplicationTimeline {
  readonly entries = input.required<HistoryEntry[]>();

  // Timeline renders only divs: list roles give it the semantics, and the empty opposite side goes.
  protected readonly passThrough: TimelinePassThrough = {
    root: { role: 'list' },
    event: { role: 'listitem' },
    eventOpposite: { class: 'hidden' },
  };

  protected readonly stepKey = historyStepKey;
}
