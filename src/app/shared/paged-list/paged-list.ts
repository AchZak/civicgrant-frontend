import { Component, computed, inject, input, linkedSignal, ResourceRef } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Paginator } from 'primeng/paginator';
import { ProgressBar } from 'primeng/progressbar';
import { Select } from 'primeng/select';
import { Skeleton } from 'primeng/skeleton';
import { EmptyState } from '../empty-state/empty-state';
import { LoadError } from '../load-error/load-error';
import { pageSizes } from './paging';

// The page and its size live in the URL, so a reload, a link and the back button keep them.
@Component({
  host: { class: 'block' },
  imports: [
    FormField,
    RouterLink,
    TranslocoDirective,
    Paginator,
    ProgressBar,
    Select,
    Skeleton,
    EmptyState,
    LoadError,
  ],
  selector: 'app-paged-list',
  templateUrl: './paged-list.html',
})
export class PagedList {
  readonly page = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly total = input.required<number | undefined>();
  readonly resource =
    input.required<Pick<ResourceRef<unknown>, 'error' | 'isLoading' | 'reload'>>();

  private readonly router = inject(Router);

  protected readonly pageSizeOptions = pageSizes.map((size) => ({ label: `${size}`, value: size }));
  protected readonly loading = computed(() => this.resource().isLoading());
  protected readonly first = computed(() => (this.page() - 1) * this.pageSize());
  protected readonly last = computed(() =>
    Math.min(this.first() + this.pageSize(), this.total() ?? 0),
  );
  protected readonly nothingToShowYet = computed(
    () => this.total() === undefined || (this.loading() && this.total() === 0),
  );
  protected readonly pastTheEnd = computed(() => {
    const total = this.total() ?? 0;
    return !this.loading() && total > 0 && this.first() >= total;
  });
  protected readonly choice = form(linkedSignal(() => ({ pageSize: this.pageSize() })));

  protected showPage(page: number): void {
    this.show(page, this.pageSize());
  }

  protected resize(pageSize: number): void {
    this.show(Math.floor(this.first() / pageSize) + 1, pageSize);
  }

  private show(page: number, pageSize: number): void {
    void this.router.navigate([], {
      queryParams: { page, pageSize },
      queryParamsHandling: 'merge',
    });
  }
}
