import { StatusSeverity } from '../shared/status-tag/status-tag';
import { ApplicationStatus } from './applications-api';

const labelKeys: Readonly<Record<ApplicationStatus, string>> = {
  DRAFT: 'applications.status.draft',
  SUBMITTED: 'applications.status.submitted',
  INFORMATION_REQUESTED: 'applications.status.informationRequested',
  ASSESSED: 'applications.status.assessed',
  APPROVED: 'applications.status.approved',
  REJECTED: 'applications.status.rejected',
};

const severities: Readonly<Record<ApplicationStatus, StatusSeverity>> = {
  DRAFT: 'secondary',
  SUBMITTED: 'info',
  INFORMATION_REQUESTED: 'warn',
  ASSESSED: 'contrast',
  APPROVED: 'success',
  REJECTED: 'danger',
};

export function applicationStatusKey(status: ApplicationStatus): string {
  return Object.hasOwn(labelKeys, status) ? labelKeys[status] : 'applications.status.unknown';
}

export function applicationStatusSeverity(status: ApplicationStatus): StatusSeverity {
  return Object.hasOwn(severities, status) ? severities[status] : 'secondary';
}
