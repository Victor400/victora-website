import { randomUUID } from 'node:crypto';
import type { TechnologyReviewFormData } from '../../pages/TechnologyReviewPage';

export function createBddTechnologyReviewData(
  overrides: Partial<TechnologyReviewFormData> = {},
): TechnologyReviewFormData {
  const uniqueId = randomUUID();

  return {
    name: `BDD Technology Review ${uniqueId}`,
    email: `bdd-${uniqueId}@example.com`,
    company: `BDD Test Company ${uniqueId}`,
    website: 'https://bdd-example.com',
    service: 'qa',
    system_type: 'web_app',
    company_size: '11_50',
    system_maturity: 'growing',
    timeline: '1_3_months',
    budget: '5_10k',
    challenge:
      'BDD automated testing to verify Technology Review form submission and backend data integrity.',
    ...overrides,
  };
}

export const alternativeBddDropdownValues: Partial<TechnologyReviewFormData> = {
  service: 'devops',
  system_type: 'mobile_app',
  company_size: '51_250',
  system_maturity: 'established',
  timeline: '3_6_months',
  budget: '10_25k',
};
