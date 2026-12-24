import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowLeft } from '@primeicons/angular/arrow-left';
import { LastAddress } from './last-address';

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

  private readonly lastAddress = inject(LastAddress);

  protected readonly backAddress = computed(() => {
    const path = this.backLink();
    return path === undefined ? undefined : this.lastAddress.of(path);
  });
}
