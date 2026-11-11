import { randomUUID } from 'node:crypto';
import type { TechnologyReviewFormData } from '../../pages/TechnologyReviewPage';

export const validTechnologyReviewFormData: TechnologyReviewFormData = {
  name: 'Sarah Thompson',
  email: 'sarah.thompson@example.com',
  company: 'Northstar Digital Ltd',
  website: 'https://northstar.example.com',
  service: 'qa',
  system_type: 'web_app',
  company_size: '11_50',
  system_maturity: 'growing',
  timeline: '1_3_months',
  budget: '5_10k',
  challenge:
    'We need to improve our regression coverage and release confidence across our customer-facing web application.',
};

export function createTechnologyReviewLeadData(): TechnologyReviewFormData {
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
