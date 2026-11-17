export function formatValue(value) {
  if (!value) return '—';

  const labels = {
    qa: 'Software Quality & Testing',
    devops: 'DevOps & Cloud Delivery',
    web_dev: 'Web Development',
    digital_transformation: 'Digital Transformation',
    maintenance: 'Maintenance & Support',
    consultancy: 'Technology Consultancy',
    other: 'Not Sure Yet',

    web_app: 'Web Application',
    mobile_app: 'Mobile Application',
    internal_system: 'Internal Business System',
    ecommerce: 'E-commerce Platform',
    cloud: 'Cloud Infrastructure',
    qa_automation: 'QA/Test Automation',
    not_sure: 'Not Sure',

    '1_10': '1–10 Employees',
    '11_50': '11–50 Employees',
    '51_250': '51–250 Employees',
    '251_plus': '251+ Employees',

    startup: 'Startup',
    growing: 'Growing',
    established: 'Established',
    legacy: 'Legacy System',

    immediate: 'Immediately',
    '1_3_months': '1–3 Months',
    '3_6_months': '3–6 Months',
    '6_plus_months': '6+ Months',

    under_5k: 'Under £5,000',
    '5_10k': '£5,000–£10,000',
    '10_25k': '£10,000–£25,000',
    '25k_plus': '£25,000+',

    new: 'New',
    qualified: 'Qualified',
    discovery_scheduled: 'Discovery Scheduled',
    proposal_sent: 'Proposal Sent',
    won: 'Won',
    lost: 'Lost',

    cold: 'Cold',
    warm: 'Warm',
    hot: 'Hot',

    low_priority: 'Low Priority',
    medium_priority: 'Medium Priority',
    high_priority: 'High Priority',
    qualified_opportunity: 'Qualified Opportunity',
  };

  return (
    labels[value] ||
    String(value)
      .replaceAll('_', ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

/**
 * Format a date using the existing locale-based behaviour.
 */
export function formatDate(value) {
  if (!value) return '—';

  return new Date(value).toLocaleString();
}

/**
 * Format a date/time using the CRM's en-GB display convention.
 * Uses the supplied fallback when the value is missing or invalid.
 */
export function formatDateTime(value, fallback = 'Date unavailable') {
  if (!value) {
    return fallback;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return fallback;
  }

  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}
