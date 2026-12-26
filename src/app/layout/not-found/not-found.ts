import { Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Compass } from '@primeicons/angular/compass';
import { MessagePage } from '../message-page/message-page';

@Component({
  imports: [TranslocoDirective, Compass, MessagePage],
  selector: 'app-not-found',
  templateUrl: './not-found.html',
})
export class NotFound {}
