import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowLeft } from '@primeicons/angular/arrow-left';

@Component({
  imports: [RouterLink, ArrowLeft],
  selector: 'app-page-header',
  templateUrl: './page-header.html',
})
export class PageHeader {
  readonly heading = input.required<string>();
  readonly headingLang = input<string | null>(null);
  readonly intro = input<string>();
  readonly backLink = input<string>();
  readonly backLabel = input<string>();
}
