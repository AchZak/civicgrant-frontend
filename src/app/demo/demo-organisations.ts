import { components } from '../api/schema';
import { Organisation } from '../organisations/organisations-api';
import { DemoState } from './demo-state';
import { notFound, refuseIf } from './refusal';

type OrganisationCollection = components['schemas']['OrganisationCollection'];
type RegisterOrganisationRequest = components['schemas']['RegisterOrganisationRequest'];

export class DemoOrganisations {
  constructor(private readonly state: DemoState) {}

  find(enterpriseNumber: string): OrganisationCollection {
    refuseIf(!hasValidCheckDigits(enterpriseNumber), 'enterpriseNumberInvalidChecksum');
    return {
      items: this.state.organisations.filter(
        (organisation) => organisation.enterpriseNumber === enterpriseNumber,
      ),
    };
  }

  get(id: string): Organisation {
    const found = this.state.organisations.find((organisation) => organisation.id === id);
    if (!found) {
      throw notFound();
    }
    return found;
  }

  register(request: RegisterOrganisationRequest): Organisation {
    const organisation = { id: crypto.randomUUID(), ...request };
    this.state.organisations.push(organisation);
    return organisation;
  }
}

function hasValidCheckDigits(enterpriseNumber: string): boolean {
  return Number(enterpriseNumber.slice(8)) === 97 - (Number(enterpriseNumber.slice(0, 8)) % 97);
}
