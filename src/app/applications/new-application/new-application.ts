import { Component, computed, inject, input, signal } from '@angular/core';
import { form, FormRoot } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { ArrowRightArrowLeft } from '@primeicons/angular/arrow-right-arrow-left';
import { Save } from '@primeicons/angular/save';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { Skeleton } from 'primeng/skeleton';
import { FundingCallConditions } from '../../funding-calls/funding-call-conditions/funding-call-conditions';
import { FundingCallPicker } from '../../funding-calls/funding-call-picker/funding-call-picker';
import { fundingCallResource } from '../../funding-calls/funding-calls-api';
import { LastDayPipe } from '../../funding-calls/last-day-pipe';
import { CurrentLanguage } from '../../language/current-language';
import { OrganisationPicker } from '../../organisations/organisation-picker/organisation-picker';
import { Organisation } from '../../organisations/organisations-api';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { Detail } from '../../shared/detail/detail';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { FormErrors } from '../../shared/form-errors/form-errors';
import { LoadError } from '../../shared/load-error/load-error';
import { LocalizedPipe } from '../../shared/localized-pipe';
import { MoneyPipe } from '../../shared/money-pipe';
import { PageBody } from '../../shared/page-body/page-body';
import { PageHeader } from '../../shared/page-header/page-header';
import { Panel } from '../../shared/panel/panel';
import { resubmittable, serverErrors } from '../../shared/server-errors';
import { warnIfUnsaved } from '../../shared/unsaved-changes';
import { ApplicationsApi } from '../applications-api';
import {
  emptyProposal,
  proposalFieldOfCode,
  proposalFields,
  proposalOf,
  proposalSchema,
} from '../proposal';
import { ProposalForm } from '../proposal-form/proposal-form';

@Component({
  imports: [
    FormRoot,
    RouterLink,
    TranslocoDirective,
    ArrowRightArrowLeft,
    Save,
    ButtonDirective,
    ButtonLabel,
    Skeleton,
    FundingCallConditions,
    FundingCallPicker,
    LastDayPipe,
    OrganisationPicker,
    BrusselsDatePipe,
    Detail,
    BusyIcon,
    FormErrors,
    LoadError,
    LocalizedPipe,
    MoneyPipe,
    PageBody,
    PageHeader,
    Panel,
    ProposalForm,
  ],
  selector: 'app-new-application',
  templateUrl: './new-application.html',
})
export class NewApplication {
  readonly fundingCallId = input<string>();

  private readonly api = inject(ApplicationsApi);
  private readonly router = inject(Router);

  protected readonly call = fundingCallResource(this.fundingCallId);
  protected readonly localizedTextLang = inject(CurrentLanguage).localizedTextLang;
  protected readonly organisation = signal<Organisation | undefined>(undefined);
  private readonly cap = computed(() => this.call.value()?.maxAmountPerApplication);

  protected readonly draftForm = form(signal(emptyProposal()), proposalSchema(this.cap), {
    submission: resubmittable({
      action: async (fields) => {
        const proposal = proposalOf(fields().value());
        const fundingCallId = this.fundingCallId();
        const organisationId = this.organisation()?.id;
        if (!proposal || !fundingCallId || !organisationId) {
          return undefined;
        }
        try {
          const application = await this.api.create({ fundingCallId, organisationId, proposal });
          await this.router.navigate(['/applications', application.id]);
          return undefined;
        } catch (error) {
          return serverErrors(
            error,
            proposalFields(fields, 'proposal.'),
            proposalFieldOfCode('proposal.'),
          );
        }
      },
    }),
  });

  constructor() {
    warnIfUnsaved(this.draftForm);
  }
}
