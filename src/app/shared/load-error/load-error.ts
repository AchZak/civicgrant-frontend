import { Component, computed, input, ResourceRef } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Refresh } from '@primeicons/angular/refresh';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { problemFrom } from '../../api/http-problem';
import { problemKey } from '../../api/problem-messages';
import { NotFound } from '../../layout/not-found/not-found';
import { BusyIcon } from '../busy-icon/busy-icon';
import { Notice } from '../notice/notice';

@Component({
  imports: [TranslocoDirective, Refresh, ButtonDirective, ButtonLabel, BusyIcon, Notice, NotFound],
  selector: 'app-load-error',
  templateUrl: './load-error.html',
})
export class LoadError {
  readonly resource =
    input.required<Pick<ResourceRef<unknown>, 'error' | 'isLoading' | 'reload'>>();

  protected readonly problem = computed(() => problemFrom(this.resource().error()));
  protected readonly messageKey = computed(() => problemKey(this.problem()));
  // The same question gets the same refusal, but a server or a connection can recover.
  protected readonly canRecover = computed(() => {
    const { status } = this.problem();
    return status === 0 || status >= 500;
  });
}
