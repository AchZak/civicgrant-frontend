import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Home } from '@primeicons/angular/home';
import { ButtonDirective, ButtonLabel } from 'primeng/button';

@Component({
  imports: [RouterLink, TranslocoDirective, Home, ButtonDirective, ButtonLabel],
  selector: 'app-message-page',
  templateUrl: './message-page.html',
})
export class MessagePage {
  readonly heading = input.required<string>();
  readonly intro = input.required<string>();
}
