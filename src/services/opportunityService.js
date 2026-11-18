import { API_BASE_URL } from '../utils/constants';
import { createJsonHeaders } from '../utils/csrf';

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

/*
|--------------------------------------------------------------------------
| Retrieve Opportunities
|--------------------------------------------------------------------------
*/

export async function getOpportunities() {
  const response = await fetch(`${API_BASE_URL}/opportunities/`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
    },
  });

  return parseResponse(response);
}

export async function getLeadOpportunities(leadId) {
  const params = new URLSearchParams({
    lead: String(leadId),
  });

  const response = await fetch(
    `${API_BASE_URL}/opportunities/?${params.toString()}`,
    {
      method: 'GET',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
      },
    },
  );

  return parseResponse(response);
}

/*
|--------------------------------------------------------------------------
| Create and Update
|--------------------------------------------------------------------------
*/

export async function createOpportunity(payload) {
  const response = await fetch(`${API_BASE_URL}/opportunities/`, {
    method: 'POST',
    headers: await createJsonHeaders({
      includeCsrf: true,
    }),
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function updateOpportunity(opportunityId, payload) {
  const response = await fetch(
    `${API_BASE_URL}/opportunities/${encodeURIComponent(opportunityId)}/`,
    {
      method: 'PATCH',
      headers: await createJsonHeaders({
        includeCsrf: true,
      }),
      credentials: 'include',
      body: JSON.stringify(payload),
    },
  );

  return parseResponse(response);
}

/*
|--------------------------------------------------------------------------
| Stage Updates
|--------------------------------------------------------------------------
*/

export async function updateOpportunityStage(opportunityId, stage) {
  return updateOpportunity(opportunityId, {
    stage,
  });
}

export async function markOpportunityWon(opportunityId) {
  return updateOpportunityStage(opportunityId, 'won');
}

export async function markOpportunityLost(opportunityId) {
  return updateOpportunityStage(opportunityId, 'lost');
}

/*
|--------------------------------------------------------------------------
| Delete
|--------------------------------------------------------------------------
*/

export async function deleteOpportunity(opportunityId) {
  const response = await fetch(
    `${API_BASE_URL}/opportunities/${encodeURIComponent(opportunityId)}/`,
    {
      method: 'DELETE',
      credentials: 'include',
      headers: await createJsonHeaders({
        includeCsrf: true,
      }),
    },
  );

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));

    throw new Error(
      data.detail || data.message || 'Unable to delete opportunity.',
    );
  }

  return true;
}

/*
|--------------------------------------------------------------------------
| Dashboard Forecast
|--------------------------------------------------------------------------
*/

export async function getOpportunityForecast() {
  const response = await fetch(`${API_BASE_URL}/opportunities/forecast/`, {
    method: 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
    },
  });

  return parseResponse(response);
}
