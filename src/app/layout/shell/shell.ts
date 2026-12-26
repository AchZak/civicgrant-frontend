import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { BuildingColumns } from '@primeicons/angular/building-columns';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { CurrentUser } from '../../auth/current-user';
import { UnsavedChanges } from '../../shared/unsaved-changes';
import { LanguageSwitch } from '../language-switch/language-switch';
import { UserMenu } from '../user-menu/user-menu';

interface NavigationLink {
  readonly path: string;
  readonly labelKey: string;
}

@Component({
  host: { '(window:beforeunload)': 'warnIfUnsaved($event)' },
  imports: [
    RouterLink,
    RouterLinkActive,
    TranslocoDirective,
    BuildingColumns,
    ConfirmDialog,
    LanguageSwitch,
    UserMenu,
  ],
  selector: 'app-shell',
  templateUrl: './shell.html',
})
export class Shell {
  private readonly user = inject(CurrentUser);
  private readonly unsavedChanges = inject(UnsavedChanges);

  protected readonly links = computed<NavigationLink[]>(() => {
    const fundingCalls = {
      path: '/funding-calls',
      labelKey: 'layout.shell.navigation.fundingCalls',
    };
    if (this.user.isStaff()) {
      return [
        { path: '/applications', labelKey: 'layout.shell.navigation.allApplications' },
        fundingCalls,
      ];
    }
    if (this.user.isApplicant()) {
      return [
        { path: '/applications', labelKey: 'layout.shell.navigation.myApplications' },
        fundingCalls,
      ];
    }
    return this.user.hasAnyRole() ? [fundingCalls] : [];
  });

  // The browser shows its own question when the tab closes or the page reloads.
  protected warnIfUnsaved(event: BeforeUnloadEvent): void {
    if (this.unsavedChanges.exist()) {
      event.preventDefault();
    }
  }
}
