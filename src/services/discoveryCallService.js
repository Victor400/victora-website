import { API_ENDPOINTS } from '../utils/constants';

async function parseResponse(response, fallbackMessage) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error('API request failed:', {
      status: response.status,
      data,
    });

    const fieldErrors = Object.entries(data)
      .filter(([key]) => !['detail', 'message'].includes(key))
      .map(([field, messages]) => {
        const formattedMessages = Array.isArray(messages)
          ? messages.join(' ')
          : String(messages);

        return `${field}: ${formattedMessages}`;
      })
      .join(' ');

    throw new Error(
      data.detail || data.message || fieldErrors || fallbackMessage,
    );
  }

  return data;
}

export async function getDiscoveryCallAvailability() {
  const response = await fetch(API_ENDPOINTS.availability);

  return parseResponse(response, 'Unable to load discovery-call availability.');
}

export async function createDiscoveryCall(payload) {
  const response = await fetch(API_ENDPOINTS.discoveryCalls, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return parseResponse(response, 'Unable to create discovery booking.');
}

export async function getLeadDiscoveryCalls(leadId) {
  const response = await fetch(
    `http://localhost:8000/api/crm/leads/${leadId}/discovery-calls/`,
    {
      credentials: 'include',
    },
  );

  return parseResponse(response, 'Unable to load lead discovery calls.');
}

export async function updateDiscoveryCallStatus(bookingId, status) {
  const response = await fetch(
    `http://localhost:8000/api/discovery-calls/${bookingId}/status/`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ status }),
    },
  );

  return parseResponse(response, 'Unable to update booking status.');
}

export async function updateDiscoveryCallManagement(bookingId, payload) {
  const response = await fetch(
    `http://localhost:8000/api/discovery-calls/${bookingId}/management/`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(payload),
    },
  );

  return parseResponse(
    response,
    'Unable to update discovery-call management details.',
  );
}
