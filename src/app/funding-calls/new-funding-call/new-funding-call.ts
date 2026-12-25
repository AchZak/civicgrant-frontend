import { Component, inject, signal } from '@angular/core';
import { apply, form, FormField, FormRoot } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Megaphone } from '@primeicons/angular/megaphone';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { FormErrors } from '../../shared/form-errors/form-errors';
import { FormRow } from '../../shared/form-row/form-row';
import { PageBody } from '../../shared/page-body/page-body';
import { PageHeader } from '../../shared/page-header/page-header';
import { resubmittable, serverErrors } from '../../shared/server-errors';
import { warnIfUnsaved } from '../../shared/unsaved-changes';
import {
  emptyFundingCallContent,
  fundingCallContentFields,
  fundingCallContentSchema,
  fundingCallFieldOfCode,
  FundingCallOpeningModel,
  fundingCallReferenceSchema,
  launchFundingCallRequestOf,
} from '../funding-call-content';
import { FundingCallForm } from '../funding-call-form/funding-call-form';
import { FundingCallsApi } from '../funding-calls-api';

@Component({
  imports: [
    FormField,
    FormRoot,
    TranslocoDirective,
    Megaphone,
    ButtonDirective,
    ButtonLabel,
    InputText,
    BusyIcon,
    FormErrors,
    FormRow,
    PageBody,
    PageHeader,
    FundingCallForm,
  ],
  selector: 'app-new-funding-call',
  templateUrl: './new-funding-call.html',
})
export class NewFundingCall {
  private readonly api = inject(FundingCallsApi);
  private readonly router = inject(Router);

  protected readonly openingForm = form(
    signal<FundingCallOpeningModel>({ reference: '', content: emptyFundingCallContent() }),
    (path) => {
      apply(path.reference, fundingCallReferenceSchema);
      apply(path.content, fundingCallContentSchema);
    },
    {
      submission: resubmittable({
        action: async (fields) => {
          const request = launchFundingCallRequestOf(fields().value());
          if (!request) {
            return undefined;
          }
          try {
            const fundingCall = await this.api.open(request);
            await this.router.navigate(['/funding-calls', fundingCall.id]);
            return undefined;
          } catch (error) {
            return serverErrors(
              error,
              { reference: fields.reference, ...fundingCallContentFields(fields.content) },
              fundingCallFieldOfCode,
            );
          }
        },
      }),
    },
  );

  constructor() {
    warnIfUnsaved(this.openingForm);
  }
}
