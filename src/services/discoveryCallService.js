import { API_ENDPOINTS } from '../utils/constants';

export async function getDiscoveryCallAvailability() {
  const response = await fetch(API_ENDPOINTS.availability);

  if (!response.ok) {
    throw new Error('Unable to load availability.');
  }

  return response.json();
}

export async function createDiscoveryCall(payload) {
  const response = await fetch(API_ENDPOINTS.discoveryCalls, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json();

    throw new Error(
      error.detail || error.message || 'Unable to create discovery booking.',
    );
  }

  return response.json();
}
