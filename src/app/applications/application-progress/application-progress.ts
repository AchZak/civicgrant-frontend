import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Check } from '@primeicons/angular/check';
import { CheckCircle } from '@primeicons/angular/check-circle';
import { Clock } from '@primeicons/angular/clock';
import { TimesCircle } from '@primeicons/angular/times-circle';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { applicationStatusKey } from '../application-status';
import { Application, ApplicationStatus, HistoryEntry, HistoryStep } from '../applications-api';
import { isReplyAwaited } from '../information-request';

type StageState = 'done' | 'current' | 'waiting' | 'upcoming' | 'approved' | 'rejected';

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
  imports: [TranslocoDirective, Check, CheckCircle, Clock, TimesCircle, BrusselsDatePipe],
  selector: 'app-application-progress',
  templateUrl: './application-progress.html',
})
export class ApplicationProgress {
  readonly application = input.required<Application>();
  readonly history = input.required<readonly HistoryEntry[]>();

  protected readonly stages = computed<Stage[]>(() => {
    const { status } = this.application();
    const done = stagesDone[status];
    const underway = isReplyAwaited(this.application()) ? 'waiting' : 'current';
    const progress = stages.map(({ labelKey, doneBy }, index): Stage => ({
      labelKey,
      state: index < done ? 'done' : index === done ? underway : 'upcoming',
      doneAt: this.history().find(({ step }) => doneBy.includes(step))?.occurredAt,
    }));
    if (done < stages.length) {
      return progress;
    }
    // Once decided, the last stage names the outcome.
    const outcome: Stage = {
      ...progress[progress.length - 1],
      labelKey: applicationStatusKey(status),
      state: status === 'REJECTED' ? 'rejected' : 'approved',
    };
    return [...progress.slice(0, -1), outcome];
  });
}
