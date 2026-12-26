import { DestroyRef, inject, Service } from '@angular/core';
import { ReadonlyFieldTree } from '@angular/forms/signals';
import { CanDeactivateFn } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { ConfirmationService } from 'primeng/api';
import { confirmed, confirmTexts } from './confirm';

@Service()
export class UnsavedChanges {
  private readonly forms = new Set<ReadonlyFieldTree<unknown>>();

  watch(form: ReadonlyFieldTree<unknown>): () => void {
    this.forms.add(form);
    return () => this.forms.delete(form);
  }

  // A form that's being sent isn't unsaved: some go to another page as their last step.
  exist(): boolean {
    return [...this.forms].some((form) => form().dirty() && !form().submitting());
  }
}

// Called in a form component's constructor; it stops when the component goes.
export function warnIfUnsaved(form: ReadonlyFieldTree<unknown>): void {
  inject(DestroyRef).onDestroy(inject(UnsavedChanges).watch(form));
}

export const confirmLeaving: CanDeactivateFn<unknown> = () =>
  !inject(UnsavedChanges).exist() ||
  confirmed(inject(ConfirmationService), {
    ...confirmTexts(inject(TranslocoService), 'layout.unsavedChanges.confirm'),
    defaultFocus: 'reject',
  });
