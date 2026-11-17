import { randomUUID } from 'node:crypto';

export function uniqueTestId(prefix = 'test'): string {
  return `${prefix}-${randomUUID()}`;
}

export function uniqueEmail(prefix = 'api-test'): string {
  return `${prefix}-${randomUUID()}@example.com`;
}

export function validLeadPayload() {
  return {
    name: 'API Test Lead',
    email: uniqueEmail(),
    company: 'Victora API Test Ltd',
    service: 'qa',
    system_type: 'qa_automation',
    company_size: '1_10',
    system_maturity: 'startup',
    timeline: 'immediate',
    budget: 'under_5k',
    challenge: 'Automated API regression testing',
  };
}

export function validDiscoveryCallPayload(email: string) {
  return {
    name: 'API Discovery Test',
    email,
    company: 'Victora QA Test',
    scheduled_at: '2027-01-15T10:00:00Z',
    duration_minutes: 30,
    meeting_type: 'google_meet',
    notes: 'Automated API test booking',
    timezone: 'Europe/London',
  };
}
