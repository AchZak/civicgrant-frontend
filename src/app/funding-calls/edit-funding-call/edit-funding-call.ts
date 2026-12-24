import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { form, FormRoot } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Save } from '@primeicons/angular/save';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { FormErrors } from '../../shared/form-errors/form-errors';
import { LoadError } from '../../shared/load-error/load-error';
import { Notice } from '../../shared/notice/notice';
import { PageBody } from '../../shared/page-body/page-body';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageSkeleton } from '../../shared/page-skeleton/page-skeleton';
import { resubmittable, serverErrors } from '../../shared/server-errors';
import { warnIfUnsaved } from '../../shared/unsaved-changes';
import {
  correctFundingCallRequestOf,
  emptyFundingCallContent,
  fundingCallContentFields,
  fundingCallContentOf,
  fundingCallContentSchema,
  fundingCallFieldOfCode,
} from '../funding-call-content';
import { FundingCallForm } from '../funding-call-form/funding-call-form';
import { fundingCallResource, FundingCallsApi } from '../funding-calls-api';
import { fundingCallStatus } from '../submission-period';

@Component({
  imports: [
    FormRoot,
    TranslocoDirective,
    Save,
    ButtonDirective,
    ButtonLabel,
    Notice,
    BusyIcon,
    FormErrors,
    LoadError,
    PageBody,
    PageHeader,
    PageSkeleton,
    FundingCallForm,
  ],
  selector: 'app-edit-funding-call',
  templateUrl: './edit-funding-call.html',
})
export class EditFundingCall {
  readonly fundingCallId = input.required<string>();

  private readonly api = inject(FundingCallsApi);
  private readonly router = inject(Router);

  protected readonly call = fundingCallResource(this.fundingCallId);
  protected readonly editable = computed(
    () => this.call.hasValue() && fundingCallStatus(this.call.value()) === 'UPCOMING',
  );

  private readonly content = linkedSignal(() =>
    this.call.hasValue() ? fundingCallContentOf(this.call.value()) : emptyFundingCallContent(),
  );

  protected readonly contentForm = form(this.content, fundingCallContentSchema, {
    submission: resubmittable({
      action: async (fields) => {
        const request = correctFundingCallRequestOf(fields().value());
        if (!request) {
          return undefined;
        }
        try {
          await this.api.correct(this.fundingCallId(), request);
          await this.router.navigate(['/funding-calls', this.fundingCallId()]);
          return undefined;
        } catch (error) {
          return serverErrors(error, fundingCallContentFields(fields), fundingCallFieldOfCode);
        }
      },
    }),
  });

  constructor() {
    warnIfUnsaved(this.contentForm);
  }
}
