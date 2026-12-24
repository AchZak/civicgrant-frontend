import { booleanAttribute, Component, input } from '@angular/core';

// A radio button's label, shown as a tile that lights up once its option is chosen.
@Component({
  host: {
    class:
      'flex cursor-pointer items-center gap-3 rounded-md border border-surface-300 text-sm font-medium hover:border-primary-400 has-checked:border-primary has-checked:bg-primary-50',
    '[class]': 'compact() ? "px-3 py-2" : "min-w-36 px-4 py-3"',
  },
  selector: 'label[app-choice]',
  template: '<ng-content />',
})
export class Choice {
  readonly compact = input(false, { transform: booleanAttribute });
}
