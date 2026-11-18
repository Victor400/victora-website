import { API_BASE_URL } from './constants';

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

export async function getCsrfToken() {
  const cookieToken = getCookie('csrftoken');

  if (cookieToken) {
    return cookieToken;
  }

  const response = await fetch(`${API_BASE_URL}/auth/csrf/`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Unable to initialise security token.');
  }

  const data = await response.json();

  if (!data.csrfToken) {
    throw new Error('Unable to obtain a security token.');
  }

  return data.csrfToken;
}

export async function createJsonHeaders({ includeCsrf = false } = {}) {
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };

  if (includeCsrf) {
    headers['X-CSRFToken'] = await getCsrfToken();
  }

  return headers;
}
