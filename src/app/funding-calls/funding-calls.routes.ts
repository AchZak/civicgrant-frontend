import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { CurrentUser } from '../auth/current-user';
import { requireAnyRole } from '../auth/role-guard';
import { confirmLeaving } from '../shared/unsaved-changes';
import { EditFundingCall } from './edit-funding-call/edit-funding-call';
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
    canDeactivate: [confirmLeaving],
    component: NewFundingCall,
  },
  {
    path: ':fundingCallId',
    title: 'fundingCalls.detail.title',
    component: FundingCallDetail,
  },
  {
    path: ':fundingCallId/edit',
    title: 'fundingCalls.edit.title',
    canActivate: [requireAnyRole('PROGRAMME_MANAGER')],
    canDeactivate: [confirmLeaving],
    component: EditFundingCall,
  },
];
