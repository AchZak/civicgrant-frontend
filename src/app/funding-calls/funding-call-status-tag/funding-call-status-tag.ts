import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { StatusSeverity, StatusTag } from '../../shared/status-tag/status-tag';
import { FundingCallState, fundingCallStateKeys } from '../submission-period';

const severities: Readonly<Record<FundingCallState, StatusSeverity>> = {
  UPCOMING: 'info',
  OPEN: 'success',
  BUDGET_USED_UP: 'warn',
  CLOSED: 'secondary',
};

@Component({
  imports: [TranslocoDirective, StatusTag],
  selector: 'app-funding-call-status-tag',
  template: '<app-status-tag *transloco="let t" [label]="t(labelKey())" [severity]="severity()" />',
})
export class FundingCallStatusTag {
  readonly state = input.required<FundingCallState>();

  protected readonly labelKey = computed(() => fundingCallStateKeys[this.state()]);
  protected readonly severity = computed(() => severities[this.state()]);
}
