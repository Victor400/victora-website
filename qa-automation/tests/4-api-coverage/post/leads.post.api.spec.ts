import { test, expect } from '../../../fixtures/fixtures';
import { validLeadPayload } from '../../../api/testData';

test.describe('Lead POST API', () => {
  test('valid lead submission returns 201 and expected response structure', async ({
    api,
  }) => {
    const payload = validLeadPayload();

    const response = await api.createLead(payload);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body).toHaveProperty('success', true);
    expect(body).toHaveProperty('created', true);
    expect(body).toHaveProperty('message', 'Lead created successfully.');
    expect(body).toHaveProperty('lead');

    expect(body.lead).toMatchObject({
      name: payload.name,
      email: payload.email,
      company: payload.company,
      service: payload.service,
      system_type: payload.system_type,
      timeline: payload.timeline,
      budget: payload.budget,
      challenge: payload.challenge,
    });

    expect(typeof body.lead.id).toBe('number');
    expect(body.lead.id).toBeGreaterThan(0);

    expect(Number.isNaN(Date.parse(body.lead.created_at))).toBe(false);
    expect(Number.isNaN(Date.parse(body.lead.updated_at))).toBe(false);
    expect(body.lead).toHaveProperty('status');
    expect(body.lead).toHaveProperty('lead_score');
  });
});
