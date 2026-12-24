import { Component, inject, input, output, signal } from '@angular/core';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { FilePdf } from '@primeicons/angular/file-pdf';
import { Trash } from '@primeicons/angular/trash';
import { ConfirmationService } from 'primeng/api';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { FileUpload, FileUploadHandlerEvent } from 'primeng/fileupload';
import { ProgressBar } from 'primeng/progressbar';
import { problemFrom } from '../../api/http-problem';
import { problemKey } from '../../api/problem-messages';
import { BrusselsDatePipe } from '../../shared/brussels-date-pipe';
import { BusyIcon } from '../../shared/busy-icon/busy-icon';
import { confirmTexts } from '../../shared/confirm';
import { Notice } from '../../shared/notice/notice';
import { ApplicationsApi, SupportingDocument } from '../applications-api';
import { FileSizePipe } from '../file-size-pipe';
import { saveFile } from '../save-file';

const tenMegabytes = 10 * 1024 * 1024;

@Component({
  imports: [
    TranslocoDirective,
    FilePdf,
    Trash,
    ButtonDirective,
    ButtonLabel,
    ConfirmDialog,
    FileUpload,
    Notice,
    ProgressBar,
    BrusselsDatePipe,
    BusyIcon,
    FileSizePipe,
  ],
  providers: [ConfirmationService],
  selector: 'app-application-documents',
  templateUrl: './application-documents.html',
})
export class ApplicationDocuments {
  readonly applicationId = input.required<string>();
  readonly documents = input.required<readonly SupportingDocument[]>();
  readonly editable = input(false);
  readonly changed = output();

  private readonly api = inject(ApplicationsApi);
  private readonly confirmation = inject(ConfirmationService);
  private readonly transloco = inject(TranslocoService);

  protected readonly maxFileSize = tenMegabytes;
  protected readonly progress = signal<number | undefined>(undefined);
  protected readonly removing = signal<string | undefined>(undefined);
  protected readonly problemKey = signal<string | undefined>(undefined);

  protected async attach(event: FileUploadHandlerEvent, uploader: FileUpload): Promise<void> {
    const file = event.files[0];
    uploader.clear();
    if (file === undefined) {
      return;
    }
    this.problemKey.set(undefined);
    this.progress.set(0);
    try {
      await this.api.attachDocument(this.applicationId(), file, (percent) =>
        this.progress.set(percent),
      );
      this.changed.emit();
    } catch (error) {
      this.problemKey.set(problemKey(problemFrom(error)));
    } finally {
      this.progress.set(undefined);
    }
  }

  protected confirmRemoval({ id, fileName }: SupportingDocument): void {
    this.confirmation.confirm({
      ...confirmTexts(this.transloco, 'applications.documents.confirm', { fileName }),
      acceptButtonProps: { severity: 'danger' },
      defaultFocus: 'reject',
      accept: () => void this.remove(id),
    });
  }

  protected async download(document: SupportingDocument): Promise<void> {
    this.problemKey.set(undefined);
    try {
      saveFile(
        await this.api.downloadDocument(this.applicationId(), document.id),
        document.fileName,
      );
    } catch (error) {
      this.problemKey.set(problemKey(problemFrom(error)));
    }
  }

  private async remove(documentId: string): Promise<void> {
    this.problemKey.set(undefined);
    this.removing.set(documentId);
    try {
      await this.api.removeDocument(this.applicationId(), documentId);
      this.changed.emit();
    } catch (error) {
      this.problemKey.set(problemKey(problemFrom(error)));
    } finally {
      this.removing.set(undefined);
    }
  }
}
