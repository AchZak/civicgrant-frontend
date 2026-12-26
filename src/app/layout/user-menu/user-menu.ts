import { Component, computed, inject, signal } from '@angular/core';
import { translateSignal } from '@jsverse/transloco';
import { ChevronDown } from '@primeicons/angular/chevron-down';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';
import { Session } from '../../auth/session';

@Component({
  imports: [ChevronDown, Menu],
  selector: 'app-user-menu',
  templateUrl: './user-menu.html',
})
export class UserMenu {
  private readonly session = inject(Session);
  private readonly signOut = translateSignal('layout.userMenu.actions.signOut');

  protected readonly userName = this.session.userName;
  protected readonly initials = this.userName
    .split(' ')
    .map((name) => name.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();
  protected readonly open = signal(false);
  protected readonly items = computed<MenuItem[]>(() => [
    { label: this.signOut(), command: () => void this.session.signOut() },
  ]);
}
