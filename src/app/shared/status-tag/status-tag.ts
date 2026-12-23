import { Component, input } from '@angular/core';
import { Tag } from 'primeng/tag';

export type StatusSeverity = 'secondary' | 'info' | 'warn' | 'success' | 'danger' | 'contrast';

@Component({
  imports: [Tag],
  selector: 'app-status-tag',
  templateUrl: './status-tag.html',
})
export class StatusTag {
  readonly label = input.required<string>();
  readonly severity = input.required<StatusSeverity>();
}
