import { Component, inject, input, linkedSignal, output, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { Refresh } from '@primeicons/angular/refresh';
import { Stamp } from '@primeicons/angular/stamp';
import { ConfirmationService } from 'primeng/api';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { InputNumber } from 'primeng/inputnumber';
import { RadioButton } from 'primeng/radiobutton';
import { Select } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { problemFrom } from '../../api/http-problem';
import { CurrentLanguage } from '../../language/current-language';
import { translatedOptions } from '../../language/translated-options';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { Choice } from '../../shared/choice/choice';
import { confirmed, confirmTexts } from '../../shared/confirm';
import { FieldErrors } from '../../shared/field-errors/field-errors';
import { FormErrors } from '../../shared/form-errors/form-errors';
import { FormRow } from '../../shared/form-row/form-row';
import { MoneyPipe } from '../../shared/money-pipe';
import { Notice } from '../../shared/notice/notice';
import { resubmittable, serverErrors } from '../../shared/server-errors';
import { warnIfUnsaved } from '../../shared/unsaved-changes';
import { Application, ApplicationsApi } from '../applications-api';
import {
  decisionFieldOfCode,
  decisionFields,
  decisionRequestOf,
  decisionSchema,
  emptyDecision,
  outcomeKey,
  outcomes,
} from '../decision';
import { rejectionGroundKey, rejectionGrounds } from '../rejection-ground';

@Component({
  imports: [
    FormField,
    FormRoot,
    TranslocoDirective,
    Refresh,
    Stamp,
    ButtonDirective,
    ButtonLabel,
    ConfirmDialog,
    InputNumber,
    RadioButton,
    Select,
    Textarea,
    BusyIcon,
    Choice,
    FieldErrors,
    FormErrors,
    FormRow,
    MoneyPipe,
    Notice,
  ],
  providers: [ConfirmationService],
  selector: 'app-decision-form',
  templateUrl: './decision-form.html',
})
export class DecisionForm {
  readonly application = input.required<Application>();
  readonly eligible = input.required<boolean>();
  readonly proposedAmount = input<number>();
  readonly remainingBudget = input<number>();
  readonly changed = output();

  private readonly api = inject(ApplicationsApi);
  private readonly confirmation = inject(ConfirmationService);
  private readonly transloco = inject(TranslocoService);

  protected readonly locale = inject(CurrentLanguage).locale;
  protected readonly outcomes = outcomes;
  protected readonly outcomeKey = outcomeKey;
  protected readonly rejectionGrounds = translatedOptions(rejectionGrounds, rejectionGroundKey);
  protected readonly conflict = signal(false);
  protected readonly recording = signal(false);

  protected readonly decisionForm = form(
    linkedSignal(() => emptyDecision(this.eligible(), this.proposedAmount())),
    decisionSchema(() => this.application().proposal.requestedAmount),
    {
      submission: resubmittable({
        action: async (fields) => {
          const request = decisionRequestOf(fields().value());
          if (!request || !(await this.confirmed())) {
            return undefined;
          }
          this.conflict.set(false);
          this.recording.set(true);
          try {
            await this.api.decide(this.application().id, request);
            fields().reset();
            this.changed.emit();
            return undefined;
          } catch (error) {
            this.conflict.set(problemFrom(error).status === 409);
            return serverErrors(error, decisionFields(fields), decisionFieldOfCode);
          } finally {
            this.recording.set(false);
          }
        },
      }),
    },
  );

  constructor() {
    warnIfUnsaved(this.decisionForm);
  }

  protected reload(): void {
    this.conflict.set(false);
    this.changed.emit();
  }

  // A decision is final, so it's confirmed first.
  private confirmed(): Promise<boolean> {
    return confirmed(
      this.confirmation,
      confirmTexts(this.transloco, 'applications.decision.confirm'),
    );
  }
}
