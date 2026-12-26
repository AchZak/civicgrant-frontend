import { Component, inject, input, output, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { TranslocoDirective } from '@jsverse/transloco';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { ChevronUp } from '@primeicons/angular/chevron-up';
import { Send } from '@primeicons/angular/send';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { Textarea } from 'primeng/textarea';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { FormErrors } from '../../shared/form-errors/form-errors';
import { FormRow } from '../../shared/form-row/form-row';
import { resubmittable, serverErrors } from '../../shared/server-errors';
import { warnIfUnsaved } from '../../shared/unsaved-changes';
import { ApplicationsApi } from '../applications-api';
import {
  emptyQuestion,
  firstDayToReplyBy,
  lastDayToReplyBy,
  questionFieldOfCode,
  questionFields,
  questionSchema,
  requestInformationRequestOf,
} from '../information-request';

@Component({
  imports: [
    FormField,
    FormRoot,
    TranslocoDirective,
    ChevronDown,
    ChevronUp,
    Send,
    ButtonDirective,
    ButtonLabel,
    DatePicker,
    Textarea,
    BusyIcon,
    FormErrors,
    FormRow,
  ],
  selector: 'app-information-request-form',
  templateUrl: './information-request-form.html',
})
export class InformationRequestForm {
  readonly applicationId = input.required<string>();
  readonly requested = output();

  private readonly api = inject(ApplicationsApi);

  protected readonly asking = signal(false);
  protected readonly firstDay = firstDayToReplyBy();
  protected readonly lastDay = lastDayToReplyBy();

  protected readonly questionForm = form(signal(emptyQuestion()), questionSchema, {
    submission: resubmittable({
      action: async (fields) => {
        const request = requestInformationRequestOf(fields().value());
        if (!request) {
          return undefined;
        }
        try {
          await this.api.requestInformation(this.applicationId(), request);
          fields().reset();
          this.requested.emit();
          return undefined;
        } catch (error) {
          return serverErrors(error, questionFields(fields), questionFieldOfCode);
        }
      },
    }),
  });

  constructor() {
    warnIfUnsaved(this.questionForm);
  }
}
