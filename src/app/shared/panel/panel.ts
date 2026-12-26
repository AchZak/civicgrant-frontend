import { booleanAttribute, Component, input } from '@angular/core';

// Flush content, such as a table, runs to the panel's edges.
@Component({
  host: { class: 'block' },
  selector: 'app-panel',
  templateUrl: './panel.html',
})
export class Panel {
  readonly heading = input<string>();
  readonly headingId = input<string>();
  readonly flush = input(false, { transform: booleanAttribute });
}
