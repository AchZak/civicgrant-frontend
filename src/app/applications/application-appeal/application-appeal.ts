import { Component, computed, inject } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { CurrentLanguage } from '../../language/current-language';
import { UiLanguage } from '../../language/ui-language';

// The Council of State's site has no English version.
const appealPages: Readonly<Record<UiLanguage, string>> = {
  nl: 'https://www.raadvst-consetat.be/nl/een-beroep-instellen/',
  fr: 'https://www.raadvst-consetat.be/fr/introduire-un-recours/',
  en: 'https://www.raadvst-consetat.be/nl/een-beroep-instellen/',
};

// The law of 11 April 1994, article 2, requires a decision to say where, how and by when to appeal.
@Component({
  imports: [TranslocoDirective],
  selector: 'app-application-appeal',
  templateUrl: './application-appeal.html',
})
export class ApplicationAppeal {
  private readonly language = inject(CurrentLanguage).language;

  protected readonly appealPage = computed(() => appealPages[this.language()]);
}
