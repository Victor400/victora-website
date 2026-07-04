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
  availability: 'http://localhost:8000/api/discovery-calls/availability/',
  discoveryCalls: 'http://localhost:8000/api/discovery-calls/',
};
