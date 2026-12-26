import { Component } from '@angular/core';

@Component({
  host: { class: 'mx-auto block max-w-6xl px-4 py-8 sm:px-6' },
  selector: 'app-page-body',
  template: '<ng-content />',
})
export class PageBody {}
