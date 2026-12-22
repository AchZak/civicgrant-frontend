import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { PageBody } from '../../shared/page-body/page-body';

@Component({
  imports: [PageBody, RouterLink, TranslocoDirective],
  selector: 'app-not-found',
  templateUrl: './not-found.html',
})
export class NotFound {}
