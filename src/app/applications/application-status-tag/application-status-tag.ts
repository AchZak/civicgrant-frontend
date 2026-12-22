import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { StatusTag } from '../../shared/status-tag/status-tag';
import { ApplicationStatus } from '../applications-api';
import { applicationStatusKey, applicationStatusSeverity } from '../application-status';

@Component({
  imports: [TranslocoDirective, StatusTag],
  selector: 'app-application-status-tag',
  template: '<app-status-tag *transloco="let t" [label]="t(labelKey())" [severity]="severity()" />',
})
export class ApplicationStatusTag {
  readonly status = input.required<ApplicationStatus>();

  protected readonly labelKey = computed(() => applicationStatusKey(this.status()));
  protected readonly severity = computed(() => applicationStatusSeverity(this.status()));
}
