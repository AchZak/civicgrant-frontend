import { Component, input } from '@angular/core';
import { ValidationError } from '@angular/forms/signals';
import { TranslocoDirective } from '@jsverse/transloco';
import { Message } from 'primeng/message';

@Component({
  host: { class: 'empty:hidden' },
  imports: [TranslocoDirective, Message],
  selector: 'app-field-errors',
  templateUrl: './field-errors.html',
})
export class FieldErrors {
  readonly errors = input.required<readonly ValidationError[]>();
}
