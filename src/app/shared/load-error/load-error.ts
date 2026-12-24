import { Component, computed, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { problemFrom } from '../../api/http-problem';
import { problemKey } from '../../api/problem-messages';
import { NotFound } from '../../layout/not-found/not-found';
import { Notice } from '../notice/notice';

@Component({
  imports: [TranslocoDirective, Notice, NotFound],
  selector: 'app-load-error',
  templateUrl: './load-error.html',
})
export class LoadError {
  readonly error = input.required<unknown>();

  protected readonly problem = computed(() => problemFrom(this.error()));
  protected readonly messageKey = computed(() => problemKey(this.problem()));
}
