import { API_ENDPOINTS } from '../utils/constants';

async function parseResponse(response, fallbackMessage) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.detail || data.message || fallbackMessage);
  }

  return data;
}

export async function getCRMDashboard() {
  const response = await fetch(API_ENDPOINTS.crmDashboard, {
    credentials: 'include',
  });

  return parseResponse(response, 'Unable to load the CRM dashboard.');
}
