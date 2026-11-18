import { API_BASE_URL, API_ENDPOINTS } from '../utils/constants';
import { createJsonHeaders } from '../utils/csrf';

function formatErrorValue(value) {
  if (Array.isArray(value)) {
    return value.map(formatErrorValue).join(' ');
  }

  if (value && typeof value === 'object') {
    return Object.entries(value)
      .map(([field, messages]) => {
        const formattedMessages = formatErrorValue(messages);
        return formattedMessages ? `${field}: ${formattedMessages}` : '';
      })
      .filter(Boolean)
      .join(' ');
  }

  return String(value || '');
}

async function parseResponse(response, fallbackMessage) {
  const contentType = response.headers.get('content-type') || '';
  let data = {};

  if (contentType.includes('application/json')) {
    data = await response.json().catch(() => ({}));
  } else {
    const responseText = await response.text().catch(() => '');

    if (responseText) {
      data = { detail: responseText };
    }
  }

  if (!response.ok) {
    console.error('API request failed:', {
      url: response.url,
      status: response.status,
      statusText: response.statusText,
      data,
    });

    const fieldErrors = Object.entries(data)
      .filter(
        ([key]) =>
          ![
            'success',
            'detail',
            'message',
            'allowed_statuses',
            'valid_statuses',
          ].includes(key),
      )
      .map(([field, messages]) => {
        const formattedMessages = formatErrorValue(messages);
        return formattedMessages ? `${field}: ${formattedMessages}` : '';
      })
      .filter(Boolean)
      .join(' ');

    const errorMessage =
      data.detail ||
      data.message ||
      fieldErrors ||
      `${fallbackMessage} Server returned ${response.status}.`;

    throw new Error(errorMessage);
  }

  return data;
}

/*
|--------------------------------------------------------------------------
| Discovery availability
|--------------------------------------------------------------------------
*/

export async function getDiscoveryCallAvailability() {
  const response = await fetch(API_ENDPOINTS.availability, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    credentials: 'include',
  });

  return parseResponse(response, 'Unable to load discovery-call availability.');
}

/*
|--------------------------------------------------------------------------
| Retrieve discovery calls
|--------------------------------------------------------------------------
*/

export async function getDiscoveryCalls() {
  const response = await fetch(API_ENDPOINTS.discoveryCalls, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    credentials: 'include',
  });

  return parseResponse(response, 'Unable to load discovery calls.');
}

export async function getLeadDiscoveryCalls(leadId) {
  if (!leadId) {
    throw new Error('A lead ID is required to load discovery calls.');
  }

  const response = await fetch(
    `${API_BASE_URL}/crm/leads/${encodeURIComponent(leadId)}/discovery-calls/`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      credentials: 'include',
    },
  );

  return parseResponse(response, 'Unable to load lead discovery calls.');
}

/*
|--------------------------------------------------------------------------
| Create discovery call
|--------------------------------------------------------------------------
*/

export async function createDiscoveryCall(payload) {
  const response = await fetch(API_ENDPOINTS.discoveryCalls, {
    method: 'POST',
    headers: await createJsonHeaders({
      includeCsrf: true,
    }),
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  return parseResponse(response, 'Unable to create discovery booking.');
}

/*
|--------------------------------------------------------------------------
| Update discovery call
|--------------------------------------------------------------------------
*/

export async function updateDiscoveryCallStatus(bookingId, bookingStatus) {
  if (!bookingId) {
    throw new Error('A booking ID is required to update the booking status.');
  }

  if (!bookingStatus) {
    throw new Error('Please select a booking status.');
  }

  const response = await fetch(
    `${API_BASE_URL}/discovery-calls/${encodeURIComponent(bookingId)}/status/`,
    {
      method: 'PATCH',
      headers: await createJsonHeaders({
        includeCsrf: true,
      }),
      credentials: 'include',
      body: JSON.stringify({
        status: bookingStatus,
      }),
    },
  );

  return parseResponse(response, 'Unable to update booking status.');
}

export async function updateDiscoveryCallManagement(bookingId, payload) {
  if (!bookingId) {
    throw new Error(
      'A booking ID is required to update discovery-call details.',
    );
  }

  const response = await fetch(
    `${API_BASE_URL}/discovery-calls/${encodeURIComponent(bookingId)}/management/`,
    {
      method: 'PATCH',
      headers: await createJsonHeaders({
        includeCsrf: true,
      }),
      credentials: 'include',
      body: JSON.stringify(payload),
    },
  );

  return parseResponse(
    response,
    'Unable to update discovery-call management details.',
  );
}

/*
|--------------------------------------------------------------------------
| Opportunity conversion
|--------------------------------------------------------------------------
*/

export async function convertDiscoveryCallToOpportunity(bookingId, payload) {
  if (!bookingId) {
    throw new Error('A booking ID is required to create an opportunity.');
  }

  if (!payload?.name?.trim()) {
    throw new Error('Opportunity name is required.');
  }

  if (!payload.estimated_value || Number(payload.estimated_value) <= 0) {
    throw new Error('Estimated opportunity value must be greater than zero.');
  }

  const probability = Number(payload.probability);

  if (Number.isNaN(probability) || probability < 0 || probability > 100) {
    throw new Error('Opportunity probability must be between 0 and 100.');
  }

  const response = await fetch(
    `${API_BASE_URL}/crm/discovery-calls/${encodeURIComponent(bookingId)}/convert/`,
    {
      method: 'POST',
      headers: await createJsonHeaders({
        includeCsrf: true,
      }),
      credentials: 'include',
      body: JSON.stringify({
        ...payload,
        name: payload.name.trim(),
        probability,
      }),
    },
  );

  return parseResponse(
    response,
    'Unable to convert discovery call to an opportunity.',
  );
}
