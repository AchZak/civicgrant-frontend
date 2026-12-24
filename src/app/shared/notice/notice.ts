import { Component, input } from '@angular/core';
import { CheckCircle } from '@primeicons/angular/check-circle';
import { ExclamationCircle } from '@primeicons/angular/exclamation-circle';
import { InfoCircle } from '@primeicons/angular/info-circle';
import { Message } from 'primeng/message';

// A boxed message whose icon says what kind it is, so the colour isn't the only sign.
@Component({
  host: { class: 'block' },
  imports: [Message, CheckCircle, ExclamationCircle, InfoCircle],
  selector: 'app-notice',
  templateUrl: './notice.html',
})
export class Notice {
  readonly severity = input<'info' | 'success' | 'error'>('info');
}
