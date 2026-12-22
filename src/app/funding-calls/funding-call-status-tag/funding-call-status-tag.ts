import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { StatusSeverity, StatusTag } from '../../shared/status-tag/status-tag';
import { FundingCallStatus } from '../funding-calls-api';

const labelKeys: Readonly<Record<FundingCallStatus, string>> = {
  UPCOMING: 'fundingCalls.status.upcoming',
  OPEN: 'fundingCalls.status.open',
  CLOSED: 'fundingCalls.status.closed',
};

const severities: Readonly<Record<FundingCallStatus, StatusSeverity>> = {
  UPCOMING: 'info',
  OPEN: 'success',
  CLOSED: 'secondary',
};

@Component({
  imports: [TranslocoDirective, StatusTag],
  selector: 'app-funding-call-status-tag',
  template: '<app-status-tag *transloco="let t" [label]="t(labelKey())" [severity]="severity()" />',
})
export class FundingCallStatusTag {
  readonly status = input.required<FundingCallStatus>();

  protected readonly labelKey = computed(() => labelKeys[this.status()]);
  protected readonly severity = computed(() => severities[this.status()]);
}
