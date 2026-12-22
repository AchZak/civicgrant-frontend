import { Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Lock } from '@primeicons/angular/lock';
import { MessagePage } from '../message-page/message-page';

@Component({
  imports: [TranslocoDirective, Lock, MessagePage],
  selector: 'app-no-access',
  templateUrl: './no-access.html',
})
export class NoAccess {}
