import { Session } from '../auth/session';
import { continueAs, demoPeople } from './demo-person';

export class DemoSession extends Session {
  constructor(readonly userName: string) {
    super();
  }

  accessToken(): Promise<string> {
    return Promise.resolve('demo');
  }

  signInAgain(): Promise<void> {
    return Promise.resolve();
  }

  // There's no account to leave: the demo goes back to its first person and keeps the changes.
  signOut(): Promise<void> {
    continueAs(demoPeople[0].role);
    return Promise.resolve();
  }
}
