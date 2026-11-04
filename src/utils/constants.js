export const API_BASE_URL = 'http://127.0.0.1:8000/api';

export const MEETING_TYPES = [
  {
    value: 'google_meet',
    label: 'Google Meet',
    icon: '💻',
    description: 'Best for quick browser-based calls.',
  },
  {
    value: 'microsoft_teams',
    label: 'Microsoft Teams',
    icon: '🏢',
    description: 'Ideal for business and corporate meetings.',
  },
  {
    value: 'zoom',
    label: 'Zoom',
    icon: '🎥',
    description: 'Use Zoom if preferred by your organisation.',
  },
  {
    value: 'phone',
    label: 'Phone Call',
    icon: '☎️',
    description: 'Speak directly by phone.',
  },
];

export const API_ENDPOINTS = {
  leads: `${API_BASE_URL}/leads/`,
  crmLeads: `${API_BASE_URL}/crm/leads/`,
  crmDashboard: `${API_BASE_URL}/crm/dashboard/`,
  availability: `${API_BASE_URL}/discovery-calls/availability/`,
  discoveryCalls: `${API_BASE_URL}/discovery-calls/`,
  opportunityForecast: `${API_BASE_URL}/opportunities/forecast/`,
  opportunities: `${API_BASE_URL}/opportunities/`,
};
