import { Component, computed, inject, input, output, signal } from '@angular/core';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { Send } from '@primeicons/angular/send';
import { ConfirmationService } from 'primeng/api';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { problemFrom } from '../../api/http-problem';
import { codeKey, problemKey } from '../../api/problem-messages';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { confirmTexts } from '../../shared/confirm';
import { Notice } from '../../shared/notice/notice';
import { Application, ApplicationsApi } from '../applications-api';

@Component({
  imports: [
    TranslocoDirective,
    ButtonDirective,
    ButtonLabel,
    ConfirmDialog,
    Notice,
    Send,
    BusyIcon,
  ],
  providers: [ConfirmationService],
  selector: 'app-application-submission',
  templateUrl: './application-submission.html',
})
export class ApplicationSubmission {
  readonly application = input.required<Application>();
  readonly unsavedChanges = input(false);
  readonly callOpen = input(true);
  readonly submitted = output();

  private readonly api = inject(ApplicationsApi);
  private readonly confirmation = inject(ConfirmationService);
  private readonly transloco = inject(TranslocoService);

  protected readonly submitting = signal(false);
  protected readonly problemKey = signal<string | undefined>(undefined);

  // Hints only: the backend checks all of this again when the application is submitted.
  protected readonly obstacleKey = computed(() => {
    if (!this.callOpen()) {
      return 'applications.submission.callNotOpen';
    }
    if (this.application().documents.length === 0) {
      return codeKey('supportingDocumentRequired');
    }
    if (this.unsavedChanges()) {
      return 'applications.submission.saveFirst';
    }
    return undefined;
  });

  protected confirmSubmission(): void {
    this.confirmation.confirm({
      ...confirmTexts(this.transloco, 'applications.submission.confirm'),
      accept: () => void this.submit(),
    });
  }

  private async submit(): Promise<void> {
    this.problemKey.set(undefined);
    this.submitting.set(true);
    try {
      await this.api.submit(this.application().id);
      this.submitted.emit();
    } catch (error) {
      this.problemKey.set(problemKey(problemFrom(error)));
    } finally {
      this.submitting.set(false);
    }
  }
}
