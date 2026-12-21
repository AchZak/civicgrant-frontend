import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { CurrentUser } from '../auth/current-user';
import { requireAnyRole } from '../auth/role-guard';
import { FundingCallDetail } from './funding-call-detail/funding-call-detail';
import { FundingCallList } from './funding-call-list/funding-call-list';
import { NewFundingCall } from './new-funding-call/new-funding-call';

export const fundingCallsRoutes: Routes = [
  {
    path: '',
    title: () =>
      inject(CurrentUser).followsEveryFundingCall()
        ? 'fundingCalls.list.all.title'
        : 'fundingCalls.list.open.title',
    component: FundingCallList,
  },
  {
    path: 'new',
    title: 'fundingCalls.new.title',
    canActivate: [requireAnyRole('PROGRAMME_MANAGER')],
    component: NewFundingCall,
  },
  {
    path: ':fundingCallId',
    title: 'fundingCalls.detail.title',
    component: FundingCallDetail,
  },
];
