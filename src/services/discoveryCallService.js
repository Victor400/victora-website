import { API_ENDPOINTS } from '../utils/constants';

const API_BASE_URL = 'http://localhost:8000/api';

function getCookie(cookieName) {
  if (typeof document === 'undefined' || !document.cookie) {
    return '';
  }

  const cookies = document.cookie.split(';');

  for (const cookie of cookies) {
    const [name, ...valueParts] = cookie.trim().split('=');

    if (name === cookieName) {
      return decodeURIComponent(valueParts.join('='));
    }
  }

  return '';
}

function getCsrfToken() {
  return getCookie('csrftoken');
}

function createJsonHeaders({ includeCsrf = false } = {}) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  if (includeCsrf) {
    const csrfToken = getCsrfToken();

    if (csrfToken) {
      headers['X-CSRFToken'] = csrfToken;
    }
  }

  return headers;
}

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
      data = {
        detail: responseText,
      };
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
    `${API_BASE_URL}/crm/leads/${leadId}/discovery-calls/`,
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
    headers: createJsonHeaders({
      includeCsrf: Boolean(getCsrfToken()),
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

  const csrfToken = getCsrfToken();

  if (!csrfToken) {
    throw new Error(
      'CSRF token is missing. Please sign out, sign in again and retry.',
    );
  }

  const response = await fetch(
    `${API_BASE_URL}/discovery-calls/${bookingId}/status/`,
    {
      method: 'PATCH',
      headers: createJsonHeaders({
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

  const csrfToken = getCsrfToken();

  if (!csrfToken) {
    throw new Error(
      'CSRF token is missing. Please sign out, sign in again and retry.',
    );
  }

  const response = await fetch(
    `${API_BASE_URL}/discovery-calls/${bookingId}/management/`,
    {
      method: 'PATCH',
      headers: createJsonHeaders({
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

  const csrfToken = getCsrfToken();

  if (!csrfToken) {
    throw new Error(
      'CSRF token is missing. Please sign out, sign in again and retry.',
    );
  }

  const response = await fetch(
    `${API_BASE_URL}/crm/discovery-calls/${bookingId}/convert/`,
    {
      method: 'POST',
      headers: createJsonHeaders({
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
