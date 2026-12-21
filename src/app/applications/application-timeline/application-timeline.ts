import { Component, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Timeline, TimelinePassThrough } from 'primeng/timeline';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { HistoryEntry } from '../applications-api';
import { historyStepKey } from '../history-step';

@Component({
  imports: [TranslocoDirective, Timeline, BrusselsDatePipe],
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
