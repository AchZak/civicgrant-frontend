import { Component } from '@angular/core';

// A radio button's label, shown as a tile that lights up once its option is chosen.
@Component({
  host: {
    class:
      'flex min-w-36 cursor-pointer items-center gap-3 rounded-md border border-surface-300 px-4 py-3 text-sm font-medium hover:border-primary-400 has-checked:border-primary has-checked:bg-primary-50',
  },
  selector: 'label[app-choice]',
  template: '<ng-content />',
})
export class Choice {}
