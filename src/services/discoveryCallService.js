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

export async function getLeadDiscoveryCalls(leadId) {
  const response = await fetch(
    `http://localhost:8000/api/crm/leads/${leadId}/discovery-calls/`,
  );

  if (!response.ok) {
    throw new Error('Unable to load lead discovery calls.');
  }

  return response.json();
}

export async function updateDiscoveryCallStatus(bookingId, status) {
  const response = await fetch(
    `http://localhost:8000/api/discovery-calls/${bookingId}/status/`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    },
  );

  if (!response.ok) {
    throw new Error('Unable to update booking status.');
  }

  return response.json();
}

export async function updateDiscoveryCallManagement(bookingId, payload) {
  const response = await fetch(
    `http://localhost:8000/api/discovery-calls/${bookingId}/management/`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    },
  );

  if (!response.ok) {
    throw new Error('Unable to update discovery call management details.');
  }

  return response.json();
}
