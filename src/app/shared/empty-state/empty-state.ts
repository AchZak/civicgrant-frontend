import { Component, input } from '@angular/core';
import { Inbox } from '@primeicons/angular/inbox';

@Component({
  host: { class: 'block' },
  imports: [Inbox],
  selector: 'app-empty-state',
  templateUrl: './empty-state.html',
})
export class EmptyState {
  readonly message = input.required<string>();
}
