import { test, expect } from '../../../fixtures/fixtures';

test.describe('Opportunity Forecast GET API', () => {
  test('GET opportunity forecast returns 200 and expected response structure', async ({
    api,
  }) => {
    const response = await api.getOpportunityForecast();

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty('total_opportunities');
    expect(body).toHaveProperty('open_opportunities');
    expect(body).toHaveProperty('won_opportunities');
    expect(body).toHaveProperty('lost_opportunities');
    expect(body).toHaveProperty('pipeline_value');
    expect(body).toHaveProperty('forecast_value');
    expect(body).toHaveProperty('won_revenue');

    expect(typeof body.total_opportunities).toBe('number');
    expect(typeof body.open_opportunities).toBe('number');
    expect(typeof body.won_opportunities).toBe('number');
    expect(typeof body.lost_opportunities).toBe('number');

    expect(typeof body.pipeline_value).toBe('string');
    expect(typeof body.forecast_value).toBe('string');
    expect(typeof body.won_revenue).toBe('string');

    expect(body.pipeline_value).toMatch(/^\d+\.\d{2}$/);
    expect(body.forecast_value).toMatch(/^\d+\.\d{2}$/);
    expect(body.won_revenue).toMatch(/^\d+\.\d{2}$/);
  });
});
