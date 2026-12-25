import { Component, inject } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Lock } from '@primeicons/angular/lock';
import { SignOut } from '@primeicons/angular/sign-out';
import { ButtonDirective, ButtonLabel } from 'primeng/button';
import { CurrentUser } from '../../auth/current-user';
import { Session } from '../../auth/session';
import { MessagePage } from '../message-page/message-page';

@Component({
  imports: [TranslocoDirective, Lock, SignOut, ButtonDirective, ButtonLabel, MessagePage],
  selector: 'app-no-access',
  templateUrl: './no-access.html',
})
export class NoAccess {
  private readonly session = inject(Session);

  protected readonly user = inject(CurrentUser);

  protected signOut(): void {
    void this.session.signOut();
  }
}
