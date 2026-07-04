import { API_ENDPOINTS } from '../utils/constants';

export async function getDiscoveryCallAvailability() {
  const response = await fetch(API_ENDPOINTS.availability);

  if (!response.ok) {
    throw new Error('Unable to load availability.');
  }

  return response.json();
}
