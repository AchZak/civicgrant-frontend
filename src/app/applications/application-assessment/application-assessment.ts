import { HttpResourceRef } from '@angular/common/http';
import { Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { TranslocoDirective } from '@jsverse/transloco';
import { Check } from '@primeicons/angular/check';
import { Clipboard } from '@primeicons/angular/clipboard';
import { Refresh } from '@primeicons/angular/refresh';
import { Times } from '@primeicons/angular/times';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { InputNumber } from 'primeng/inputnumber';
import { RadioButton } from 'primeng/radiobutton';
import { Textarea } from 'primeng/textarea';
import { problemFrom } from '../../api/http-problem';
import { CurrentUser } from '../../auth/current-user';
import { EligibilityCondition } from '../../funding-calls/funding-calls-api';
import { CurrentLanguage } from '../../language/current-language';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { Choice } from '../../shared/choice/choice';
import { Detail } from '../../shared/detail/detail';
import { FieldErrors } from '../../shared/field-errors/field-errors';
import { FormErrors } from '../../shared/form-errors/form-errors';
import { FormRow } from '../../shared/form-row/form-row';
import { LoadError } from '../../shared/load-error/load-error';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { MoneyPipe } from '../../shared/money-pipe';
import { Notice } from '../../shared/notice/notice';
import { resubmittable, serverErrors } from '../../shared/server-errors';
import { warnIfUnsaved } from '../../shared/unsaved-changes';
import { Application, ApplicationsApi, Assessment } from '../applications-api';
import {
  assessmentFieldOfCode,
  assessmentFields,
  assessmentRequestOf,
  assessmentSchema,
  emptyAssessment,
  missesCondition,
  recommendationKey,
  recommendationOf,
  recommendations,
} from '../assessment';
import { isReadyToAssess } from '../information-request';

const answers = [
  { value: true, key: 'applications.assessment.conditionCheck.met' },
  { value: false, key: 'applications.assessment.conditionCheck.notMet' },
] as const;

// Staff read the assessment; an assessor records it once nothing is awaited from the applicant.
@Component({
  imports: [
    FormField,
    FormRoot,
    TranslocoDirective,
    Check,
    Clipboard,
    Refresh,
    Times,
    ButtonDirective,
    ButtonLabel,
    InputNumber,
    RadioButton,
    Textarea,
    BrusselsDatePipe,
    BusyIcon,
    Choice,
    Detail,
    FieldErrors,
    FormErrors,
    FormRow,
    LoadError,
    LocalizedPipe,
    MoneyPipe,
    Notice,
  ],
  selector: 'app-application-assessment',
  templateUrl: './application-assessment.html',
})
export class ApplicationAssessment {
  readonly application = input.required<Application>();
  readonly assessment = input.required<HttpResourceRef<Assessment | undefined>>();
  readonly conditions = input.required<readonly EligibilityCondition[]>();
  readonly changed = output();

  private readonly api = inject(ApplicationsApi);
  private readonly user = inject(CurrentUser);
  private readonly language = inject(CurrentLanguage);

  protected readonly locale = this.language.locale;
  protected readonly localizedTextLang = this.language.localizedTextLang;
  protected readonly answers = answers;
  protected readonly recommendations = recommendations;
  protected readonly recommendationKey = recommendationKey;
  protected readonly canAssess = computed(
    () => this.user.isAssessor() && isReadyToAssess(this.application()),
  );
  protected readonly conflict = signal(false);

  // Empty for an assessment recorded before funding calls had conditions.
  protected readonly checkedConditions = computed(() => {
    const assessment = this.assessment();
    const checks = assessment.hasValue() ? assessment.value().conditionChecks : [];
    return this.conditions().flatMap(({ id, text }) =>
      checks.filter((check) => check.conditionId === id).map(({ met }) => ({ id, text, met })),
    );
  });

  protected readonly assessmentForm = form(
    linkedSignal(() => emptyAssessment(this.conditions())),
    assessmentSchema(() => this.application().proposal.requestedAmount),
    {
      submission: resubmittable({
        action: async (fields) => {
          const request = assessmentRequestOf(fields().value());
          if (!request) {
            return undefined;
          }
          this.conflict.set(false);
          try {
            await this.api.recordAssessment(this.application().id, request);
            fields().reset();
            this.changed.emit();
            return undefined;
          } catch (error) {
            this.conflict.set(problemFrom(error).status === 409);
            return serverErrors(error, assessmentFields(fields), assessmentFieldOfCode);
          }
        },
      }),
    },
  );
  protected readonly notEligible = computed(() => missesCondition(this.assessmentForm().value()));
  protected readonly recommendation = computed(() =>
    recommendationOf(this.assessmentForm().value()),
  );

  constructor() {
    warnIfUnsaved(this.assessmentForm);
  }

  protected reload(): void {
    this.conflict.set(false);
    this.changed.emit();
  }
}
