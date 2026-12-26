import { Component, inject, model, signal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required } from '@angular/forms/signals';
import { TranslocoDirective } from '@jsverse/transloco';
import { ArrowRightArrowLeft } from '@primeicons/angular/arrow-right-arrow-left';
import { Plus } from '@primeicons/angular/plus';
import { Search } from '@primeicons/angular/search';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { codeKey } from '../../api/problem-messages';
import { translatedOptions } from '../../language/translated-options';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { FormErrors } from '../../shared/form-errors/form-errors';
import { FormRow } from '../../shared/form-row/form-row';
import { Notice } from '../../shared/notice/notice';
import { onceTouched, resubmittable, serverErrors } from '../../shared/server-errors';
import { formatEnterpriseNumber, parseEnterpriseNumber } from '../enterprise-number';
import { legalFormKey, legalForms } from '../legal-form';
import { LegalForm, Organisation, OrganisationsApi } from '../organisations-api';

const enterpriseNumberCodes = {
  enterpriseNumberInvalidFormat: 'enterpriseNumber',
  enterpriseNumberInvalidChecksum: 'enterpriseNumber',
};

@Component({
  imports: [
    FormField,
    FormRoot,
    TranslocoDirective,
    ArrowRightArrowLeft,
    Plus,
    Search,
    ButtonDirective,
    ButtonLabel,
    InputText,
    Notice,
    Select,
    BusyIcon,
    FormErrors,
    FormRow,
  ],
  selector: 'app-organisation-picker',
  templateUrl: './organisation-picker.html',
})
export class OrganisationPicker {
  readonly organisation = model<Organisation>();

  private readonly api = inject(OrganisationsApi);

  protected readonly legalForms = translatedOptions(legalForms, legalFormKey);
  protected readonly legalFormKey = legalFormKey;
  protected readonly format = formatEnterpriseNumber;
  protected readonly unregisteredNumber = signal<string | undefined>(undefined);

  protected readonly lookupForm = form(
    signal<{ enterpriseNumber: string }>({ enterpriseNumber: '' }),
    (path) => {
      required(path.enterpriseNumber, {
        when: onceTouched,
        message: 'organisations.validation.enterpriseNumberRequired',
      });
    },
    {
      submission: resubmittable({
        action: async (fields) => {
          const enterpriseNumber = parseEnterpriseNumber(fields.enterpriseNumber().value());
          if (enterpriseNumber === undefined) {
            return {
              kind: 'format',
              message: codeKey('enterpriseNumberInvalidFormat'),
              fieldTree: fields.enterpriseNumber,
            };
          }
          try {
            const found = await this.api.find(enterpriseNumber);
            this.unregisteredNumber.set(found ? undefined : enterpriseNumber);
            this.organisation.set(found);
            return undefined;
          } catch (error) {
            return serverErrors(
              error,
              { enterpriseNumber: fields.enterpriseNumber },
              enterpriseNumberCodes,
            );
          }
        },
      }),
    },
  );

  protected readonly registerForm = form(
    signal<{ name: string; legalForm: LegalForm | null }>({ name: '', legalForm: null }),
    (path) => {
      required(path.name, {
        when: onceTouched,
        message: codeKey('organisationNameRequired'),
      });
      maxLength(path.name, 200, { message: codeKey('organisationNameTooLong') });
      required(path.legalForm, {
        when: onceTouched,
        message: 'organisations.validation.legalFormRequired',
      });
    },
    {
      submission: resubmittable({
        action: async (fields) => {
          const { name, legalForm } = fields().value();
          const enterpriseNumber = this.unregisteredNumber();
          if (legalForm === null || enterpriseNumber === undefined) {
            return undefined;
          }
          try {
            this.organisation.set(await this.api.register({ enterpriseNumber, name, legalForm }));
            this.unregisteredNumber.set(undefined);
            return undefined;
          } catch (error) {
            return serverErrors(
              error,
              { name: fields.name, legalForm: fields.legalForm },
              {
                organisationNameRequired: 'name',
                organisationNameTooLong: 'name',
              },
            );
          }
        },
      }),
    },
  );

  protected chooseAnother(): void {
    this.organisation.set(undefined);
    this.unregisteredNumber.set(undefined);
  }
}
