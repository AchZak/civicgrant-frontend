import { Component } from '@angular/core';
import { Skeleton } from 'primeng/skeleton';
import { PageBody } from '../page-body/page-body';

@Component({
  imports: [Skeleton, PageBody],
  selector: 'app-page-skeleton',
  templateUrl: './page-skeleton.html',
})
export class PageSkeleton {}
