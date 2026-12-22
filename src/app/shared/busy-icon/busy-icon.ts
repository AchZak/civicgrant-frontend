import { Component } from '@angular/core';
import { Spinner } from '@primeicons/angular/spinner';

@Component({
  imports: [Spinner],
  selector: 'app-busy-icon',
  host: { class: 'flex animate-spin' },
  template: '<svg data-p-icon="spinner" [size]="14"></svg>',
})
export class BusyIcon {}
