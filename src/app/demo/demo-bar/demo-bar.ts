import { Component, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { Refresh } from '@primeicons/angular/refresh';
import { ConfirmationService } from 'primeng/api';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { Select } from 'primeng/select';
import { Role } from '../../auth/current-user';
import { translatedOptions } from '../../language/translated-options';
import { confirmed, confirmTexts } from '../../shared/confirm';
import { UnsavedChanges } from '../../shared/unsaved-changes';
import { continueAs, currentPerson, demoPeople } from '../demo-person';
import { forgetChanges } from '../demo-state';

const roleKeys: Readonly<Record<Role, string>> = {
  APPLICANT: 'demo.role.applicant',
  ASSESSOR: 'demo.role.assessor',
  DECISION_MAKER: 'demo.role.decisionMaker',
  PROGRAMME_MANAGER: 'demo.role.programmeManager',
};

const hintKeys: Readonly<Record<Role, string>> = {
  APPLICANT: 'demo.hint.applicant',
  ASSESSOR: 'demo.hint.assessor',
  DECISION_MAKER: 'demo.hint.decisionMaker',
  PROGRAMME_MANAGER: 'demo.hint.programmeManager',
};

@Component({
  imports: [FormField, TranslocoDirective, Refresh, ButtonDirective, ButtonLabel, Select],
  selector: 'app-demo-bar',
  templateUrl: './demo-bar.html',
})
export class DemoBar {
  private readonly router = inject(Router);
  private readonly unsavedChanges = inject(UnsavedChanges);
  private readonly confirmation = inject(ConfirmationService);
  private readonly transloco = inject(TranslocoService);

  private readonly role = currentPerson().role;
  protected readonly hintKey = hintKeys[this.role];
  protected readonly roles = translatedOptions(
    demoPeople.map((person) => person.role),
    (role) => roleKeys[role],
  );
  protected readonly choice = form(signal({ role: this.role }));

  // Leaving through the router first lets a page ask about unsaved changes.
  protected async switchTo(role: Role): Promise<void> {
    await this.router.navigateByUrl('/');
    if (this.unsavedChanges.exist()) {
      this.choice.role().value.set(this.role);
      return;
    }
    continueAs(role);
  }

  protected async startAgain(): Promise<void> {
    const sure = await confirmed(this.confirmation, {
      ...confirmTexts(this.transloco, 'demo.startAgain.confirm'),
      defaultFocus: 'reject',
    });
    if (sure) {
      forgetChanges();
      continueAs(demoPeople[0].role);
    }
  }
}
