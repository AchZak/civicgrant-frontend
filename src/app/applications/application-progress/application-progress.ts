import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { CheckCircle } from '@primeicons/angular/check-circle';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { ApplicationStatus, HistoryEntry, HistoryStep } from '../applications-api';

type StageState = 'done' | 'current' | 'upcoming';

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
  imports: [TranslocoDirective, CheckCircle, BrusselsDatePipe],
  selector: 'app-application-progress',
  templateUrl: './application-progress.html',
})
export class ApplicationProgress {
  readonly status = input.required<ApplicationStatus>();
  readonly history = input.required<readonly HistoryEntry[]>();

  protected readonly stages = computed<Stage[]>(() => {
    const done = stagesDone[this.status()];
    return stages.map(({ labelKey, doneBy }, index) => ({
      labelKey,
      state: index < done ? 'done' : index === done ? 'current' : 'upcoming',
      doneAt: this.history().find(({ step }) => doneBy.includes(step))?.occurredAt,
    }));
  });
}
