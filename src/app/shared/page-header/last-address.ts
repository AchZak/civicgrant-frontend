import { effect, inject, Service } from '@angular/core';
import { Router, UrlTree } from '@angular/router';

// The address each page was last shown at, so a link back to a list keeps its filter and page.
@Service()
export class LastAddress {
  private readonly router = inject(Router);
  private readonly addresses = new Map<string, UrlTree>();

  constructor() {
    effect(() => {
      const url = this.router.lastSuccessfulNavigation()?.finalUrl;
      if (url) {
        const [path] = this.router.serializeUrl(url).split('?');
        this.addresses.set(path, url);
      }
    });
  }

  of(path: string): UrlTree | string {
    return this.addresses.get(path) ?? path;
  }
}
