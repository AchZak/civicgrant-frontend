import { Application, Assessment, Decision, HistoryEntry } from '../applications/applications-api';
import { FundingCall } from '../funding-calls/funding-calls-api';
import { Organisation } from '../organisations/organisations-api';
import { demoData } from './demo-data';
import { readStored, removeStored, store } from './demo-storage';

export interface ApplicationFile {
  readonly application: Application;
  assessment?: Assessment;
  decision?: Decision;
  readonly history: HistoryEntry[];
}

export interface DemoState {
  readonly fundingCalls: FundingCall[];
  readonly organisations: Organisation[];
  readonly applications: ApplicationFile[];
}

const storageKey = 'civicgrant.demo.state';

export function loadState(): DemoState {
  const stored = readStored(storageKey);
  return stored === null ? structuredClone(demoData) : (JSON.parse(stored) as DemoState);
}

export function saveState(state: DemoState): void {
  store(storageKey, JSON.stringify(state));
}

export function forgetChanges(): void {
  removeStored(storageKey);
}
