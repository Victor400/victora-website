const API_BASE_URL = 'http://127.0.0.1:8000/api';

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

function createHeaders({ includeCsrf = false } = {}) {
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };

  if (includeCsrf) {
    const csrfToken = getCookie('csrftoken');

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
    const fieldErrors = Object.entries(data)
      .filter(([key]) => !['success', 'detail', 'message'].includes(key))
      .map(([field, messages]) => {
        const formattedMessages = formatErrorValue(messages);

        return formattedMessages ? `${field}: ${formattedMessages}` : '';
      })
      .filter(Boolean)
      .join(' ');

    console.error('Lead notes API request failed:', {
      url: response.url,
      status: response.status,
      statusText: response.statusText,
      data,
    });

    throw new Error(
      data.detail ||
        data.message ||
        fieldErrors ||
        `${fallbackMessage} Server returned ${response.status}.`,
    );
  }

  return data;
}

export async function getLeadNotes(leadId) {
  if (!leadId) {
    throw new Error('A lead ID is required to load notes.');
  }

  const response = await fetch(`${API_BASE_URL}/crm/leads/${leadId}/notes/`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    credentials: 'include',
  });

  return parseResponse(response, 'Unable to load lead notes.');
}

export async function createLeadNote(leadId, noteText) {
  if (!leadId) {
    throw new Error('A lead ID is required to create a note.');
  }

  if (!noteText?.trim()) {
    throw new Error('Enter a note before saving.');
  }

  const response = await fetch(`${API_BASE_URL}/crm/leads/${leadId}/notes/`, {
    method: 'POST',
    headers: createHeaders({
      includeCsrf: true,
    }),
    credentials: 'include',
    body: JSON.stringify({
      note: noteText.trim(),
    }),
  });

  return parseResponse(response, 'Unable to create lead note.');
}

export async function updateLeadNote(noteId, noteText) {
  if (!noteId) {
    throw new Error('A note ID is required to update a note.');
  }

  if (!noteText?.trim()) {
    throw new Error('A note cannot be empty.');
  }

  const response = await fetch(`${API_BASE_URL}/crm/notes/${noteId}/`, {
    method: 'PUT',
    headers: createHeaders({
      includeCsrf: true,
    }),
    credentials: 'include',
    body: JSON.stringify({
      note: noteText.trim(),
    }),
  });

  return parseResponse(response, 'Unable to update lead note.');
}
