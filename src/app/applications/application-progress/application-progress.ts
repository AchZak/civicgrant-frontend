import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { CheckCircle } from '@primeicons/angular/check-circle';
import { Clock } from '@primeicons/angular/clock';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { Application, ApplicationStatus, HistoryEntry, HistoryStep } from '../applications-api';
import { isReplyAwaited } from '../information-request';

type StageState = 'done' | 'current' | 'waiting' | 'upcoming';

interface Stage {
  readonly labelKey: string;
  readonly state: StageState;
  readonly doneAt?: string;
}

const stages: readonly { labelKey: string; doneBy: readonly HistoryStep[] }[] = [
  { labelKey: 'applications.progress.stages.draft', doneBy: ['CREATED'] },
  { labelKey: 'applications.progress.stages.submission', doneBy: ['SUBMITTED'] },
  { labelKey: 'applications.progress.stages.assessment', doneBy: ['ASSESSED'] },
  { labelKey: 'applications.progress.stages.decision', doneBy: ['APPROVED', 'REJECTED'] },
];

const stagesDone: Readonly<Record<ApplicationStatus, number>> = {
  DRAFT: 0,
  SUBMITTED: 2,
  INFORMATION_REQUESTED: 2,
  ASSESSED: 3,
  APPROVED: 4,
  REJECTED: 4,
};

@Component({
  imports: [TranslocoDirective, CheckCircle, Clock, BrusselsDatePipe],
  selector: 'app-application-progress',
  templateUrl: './application-progress.html',
})
export class ApplicationProgress {
  readonly application = input.required<Application>();
  readonly history = input.required<readonly HistoryEntry[]>();

  protected readonly stages = computed<Stage[]>(() => {
    const done = stagesDone[this.application().status];
    const underway = isReplyAwaited(this.application()) ? 'waiting' : 'current';
    return stages.map(({ labelKey, doneBy }, index) => ({
      labelKey,
      state: index < done ? 'done' : index === done ? underway : 'upcoming',
      doneAt: this.history().find(({ step }) => doneBy.includes(step))?.occurredAt,
    }));
  });
}
