import { Role } from '../auth/current-user';
import { readStored, store } from './demo-storage';

export interface DemoPerson {
  readonly role: Role;
  readonly name: string;
}

export const demoPeople: readonly DemoPerson[] = [
  { role: 'APPLICANT', name: 'Lotte Peeters' },
  { role: 'ASSESSOR', name: 'Luca Moretti' },
  { role: 'DECISION_MAKER', name: 'Sofie Lambert' },
  { role: 'PROGRAMME_MANAGER', name: 'Thomas Claes' },
];

const storageKey = 'civicgrant.demo.role';

export function currentPerson(): DemoPerson {
  const role = readStored(storageKey);
  return demoPeople.find((person) => person.role === role) ?? demoPeople[0];
}

// The roles are read once, before the app starts, so another person means a new page load.
export function continueAs(role: Role): void {
  store(storageKey, role);
  location.assign('/');
}
