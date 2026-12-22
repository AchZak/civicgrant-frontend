import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { BuildingColumns } from '@primeicons/angular/building-columns';
import { CurrentUser } from '../../auth/current-user';
import { LanguageSwitch } from '../language-switch/language-switch';
import { UserMenu } from '../user-menu/user-menu';

interface NavigationLink {
  readonly path: string;
  readonly labelKey: string;
}

@Component({
  imports: [
    RouterLink,
    RouterLinkActive,
    TranslocoDirective,
    BuildingColumns,
    LanguageSwitch,
    UserMenu,
  ],
  selector: 'app-shell',
  templateUrl: './shell.html',
})
export class Shell {
  private readonly user = inject(CurrentUser);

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
}
