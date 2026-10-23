import { randomUUID } from 'node:crypto';

export function createTechnologyReviewLeadData() {
  const uniqueId = randomUUID();

  return {
    name: `US5.6 Integration Lead ${uniqueId}`,
    email: `us5-6-${uniqueId}@example.com`,
    company: `US5.6 Integration Company ${uniqueId}`,
    website: 'https://us5-6.example.com',
    service: 'qa',
    system_type: 'web_app',
    company_size: '11_50',
    system_maturity: 'growing',
    timeline: '1_3_months',
    budget: '5_10k',
    challenge:
      'US5.6 UI to API integration validation for customer lead data persistence.',
  };
}
