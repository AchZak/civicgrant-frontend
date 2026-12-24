import { Component, computed, inject, input, output, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { TranslocoDirective } from '@jsverse/transloco';
import { Reply } from '@primeicons/angular/reply';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { Textarea } from 'primeng/textarea';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { FormErrors } from '../../shared/form-errors/form-errors';
import { FormRow } from '../../shared/form-row/form-row';
import { resubmittable, serverErrors } from '../../shared/server-errors';
import { warnIfUnsaved } from '../../shared/unsaved-changes';
import { ApplicationDocuments } from '../application-documents/application-documents';
import { Application, ApplicationsApi } from '../applications-api';
import {
  answerFieldOfCode,
  answerSchema,
  documentsOfReply,
  isReplyAwaited,
} from '../information-request';

@Component({
  imports: [
    FormField,
    FormRoot,
    TranslocoDirective,
    Reply,
    ButtonDirective,
    ButtonLabel,
    Textarea,
    BusyIcon,
    FormErrors,
    FormRow,
    ApplicationDocuments,
  ],
  selector: 'app-information-reply-form',
  templateUrl: './information-reply-form.html',
})
export class InformationReplyForm {
  readonly application = input.required<Application>();
  readonly documentsChanged = output();
  readonly replied = output();

  private readonly api = inject(ApplicationsApi);

  protected readonly documents = computed(() => documentsOfReply(this.application()));
  protected readonly overdue = computed(() => !isReplyAwaited(this.application()));

  protected readonly answerForm = form(signal({ answer: '' }), answerSchema, {
    submission: resubmittable({
      action: async (fields) => {
        try {
          await this.api.replyToInformationRequest(this.application().id, fields().value());
          fields().reset();
          this.replied.emit();
          return undefined;
        } catch (error) {
          return serverErrors(error, { answer: fields.answer }, answerFieldOfCode);
        }
      },
    }),
  });

  constructor() {
    warnIfUnsaved(this.answerForm);
  }
}
