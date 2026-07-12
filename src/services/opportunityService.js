const API_BASE_URL = 'http://localhost:8000/api';

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data.detail ||
      data.message ||
      Object.values(data).flat().join(' ') ||
      'Opportunity request failed.';

    throw new Error(message);
  }

  return data;
}

export async function getLeadOpportunities(leadId) {
  const response = await fetch(
    `${API_BASE_URL}/opportunities/?lead=${leadId}`,
    {
      credentials: 'include',
    },
  );

  return parseResponse(response);
}

export async function createOpportunity(payload) {
  const response = await fetch(`${API_BASE_URL}/opportunities/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function updateOpportunity(opportunityId, payload) {
  const response = await fetch(
    `${API_BASE_URL}/opportunities/${opportunityId}/`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(payload),
    },
  );

  return parseResponse(response);
}

export async function deleteOpportunity(opportunityId) {
  const response = await fetch(
    `${API_BASE_URL}/opportunities/${opportunityId}/`,
    {
      method: 'DELETE',
      credentials: 'include',
    },
  );

  if (!response.ok) {
    throw new Error('Unable to delete opportunity.');
  }

  return true;
}

export async function getOpportunityForecast() {
  const response = await fetch(`${API_BASE_URL}/opportunities/forecast/`, {
    credentials: 'include',
  });

  return parseResponse(response);
}
