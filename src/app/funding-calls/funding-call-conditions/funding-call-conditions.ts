import { Component, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { CurrentLanguage } from '../../language/current-language';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { EligibilityCondition } from '../funding-calls-api';

@Component({
  imports: [TranslocoDirective, LocalizedPipe],
  selector: 'app-funding-call-conditions',
  templateUrl: './funding-call-conditions.html',
})
export class FundingCallConditions {
  readonly conditions = input.required<readonly EligibilityCondition[]>();

  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;
}
