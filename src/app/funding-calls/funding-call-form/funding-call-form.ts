import { Component, computed, inject, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { TranslocoDirective } from '@jsverse/transloco';
import { Plus } from '@primeicons/angular/plus';
import { Trash } from '@primeicons/angular/trash';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { InputNumber } from 'primeng/inputnumber';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { CurrentLanguage } from '../../language/current-language';
import { FormRow } from '../../shared/form-row/form-row';
import { Panel } from '../../shared/panel/panel';
import {
  earliestFirstDay,
  earliestLastDay,
  emptyText,
  FundingCallContentModel,
  maxConditions,
} from '../funding-call-content';

// In the language of the field, whatever language the screen is in.
const conditionExample = {
  nl: 'Bijvoorbeeld: Het project vindt plaats in België.',
  fr: 'Par exemple : Le projet se déroule en Belgique.',
};

@Component({
  imports: [
    FormField,
    TranslocoDirective,
    Plus,
    Trash,
    ButtonDirective,
    ButtonLabel,
    DatePicker,
    InputNumber,
    InputText,
    Textarea,
    FormRow,
    Panel,
  ],
  selector: 'app-funding-call-form',
  templateUrl: './funding-call-form.html',
})
export class FundingCallForm {
  readonly fields = input.required<FieldTree<FundingCallContentModel>>();

  protected readonly locale = inject(CurrentLanguage).locale;
  protected readonly maxConditions = maxConditions;
  protected readonly conditionExample = conditionExample;
  protected readonly earliestFirstDay = earliestFirstDay();
  protected readonly earliestLastDay = computed(() =>
    earliestLastDay(this.fields().firstDay().value()),
  );

  protected addCondition(): void {
    this.fields()
      .conditions()
      .value.update((conditions) => [...conditions, emptyText()]);
  }

  protected removeCondition(index: number): void {
    this.fields()
      .conditions()
      .value.update((conditions) => conditions.filter((_, position) => position !== index));
  }
}
