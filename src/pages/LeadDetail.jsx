import { useEffect, useState } from 'react';
import { formatDate, formatValue } from '../utils/formatters';
import LeadBookings from '../components/discovery/LeadBookings';
import LeadOpportunities from '../components/crm/LeadOpportunities';

const API_BASE_URL = 'http://localhost:8000';

const leadStatuses = [
  { value: 'new', label: 'New' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'discovery_scheduled', label: 'Discovery Scheduled' },
  { value: 'follow_up', label: 'Follow-up' },
  { value: 'proposal_pending', label: 'Proposal Pending' },
  { value: 'proposal_sent', label: 'Proposal Sent' },
  { value: 'won', label: 'Won' },
  { value: 'lost', label: 'Lost' },
];

function getActivityBadgeClass(activityType) {
  const badgeClasses = {
    lead_created: 'bg-emerald-50 text-emerald-700',
    email_sent: 'bg-blue-50 text-blue-700',
    status_changed: 'bg-orange-50 text-orange-700',
    note_added: 'bg-purple-50 text-purple-700',
    discovery_call: 'bg-cyan-50 text-cyan-700',
    proposal_sent: 'bg-indigo-50 text-indigo-700',
    proposal_viewed: 'bg-indigo-50 text-indigo-700',
    task_created: 'bg-slate-100 text-slate-700',
  };

  return badgeClasses[activityType] || 'bg-slate-100 text-slate-700';
}

export default function LeadDetail() {
  const [lead, setLead] = useState(null);
  const [statusHistory, setStatusHistory] = useState([]);
  const [activities, setActivities] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const pathParts = window.location.pathname.split('/');
  const leadId = pathParts[pathParts.length - 1];

  async function fetchStatusHistory() {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/crm/leads/${leadId}/status-history/`,
        { credentials: 'include' },
      );

      const data = await response.json();

      if (response.ok) {
        setStatusHistory(data.history);
      }
    } catch {
      setStatusHistory([]);
    }
  }

  async function fetchActivities() {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/crm/leads/${leadId}/activity/`,
        { credentials: 'include' },
      );

      const data = await response.json();

      if (response.ok) {
        setActivities(data.activities);
      }
    } catch {
      setActivities([]);
    }
  }

  useEffect(() => {
    async function fetchLead() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/crm/leads/${leadId}/`,
          { credentials: 'include' },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || 'Unable to load lead details.');
        }

        setLead(data.lead);
        setSelectedStatus(data.lead.status);
      } catch (error) {
        setErrorMessage(
          error.message ||
            'Unable to load lead details. Please make sure the backend server is running.',
        );
      }
    }

    fetchLead();
    fetchStatusHistory();
    fetchActivities();
  }, [leadId]);

  async function handleStatusUpdate() {
    setStatusMessage('');

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/crm/leads/${leadId}/status/`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            status: selectedStatus,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setStatusMessage(data.message || 'Unable to update status.');
        return;
      }

      setLead(data.lead);
      setSelectedStatus(data.lead.status);
      setStatusMessage('Status updated successfully.');
      fetchStatusHistory();
      fetchActivities();
    } catch {
      setStatusMessage('Unable to update status. Please try again.');
    }
  }

  if (errorMessage) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
          {errorMessage}
        </div>
      </section>
    );
  }

  if (!lead) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-slate-600">
          Loading lead details...
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <a
            href="/crm"
            className="text-sm font-semibold text-cyan-700 hover:text-cyan-800"
          >
            ← Back to CRM Dashboard
          </a>

          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700">
                Lead Detail
              </span>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {lead.name}
              </h1>

              <p className="mt-2 text-sm text-slate-500">{lead.email}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                Score: {lead.lead_score}
              </span>

              <span className="rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
                {formatValue(lead.lead_temperature)}
              </span>

              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                {formatValue(lead.lead_category)}
              </span>

              <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                {formatValue(lead.status)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Contact Information
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <DetailRow label="Name" value={lead.name} />
              <DetailRow label="Email" value={lead.email} />
              <DetailRow label="Company" value={lead.company} />
              <DetailRow label="Website" value={lead.website} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Lead Intelligence
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <DetailRow label="Lead Score" value={lead.lead_score} />
              <DetailRow
                label="Temperature"
                value={formatValue(lead.lead_temperature)}
              />
              <DetailRow
                label="Category"
                value={formatValue(lead.lead_category)}
              />
              <DetailRow label="Status" value={formatValue(lead.status)} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-bold text-slate-950">
              Qualification Answers
            </h2>

            <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
              <DetailRow label="Service" value={formatValue(lead.service)} />
              <DetailRow
                label="System Type"
                value={formatValue(lead.system_type)}
              />
              <DetailRow
                label="Company Size"
                value={formatValue(lead.company_size)}
              />
              <DetailRow
                label="System Maturity"
                value={formatValue(lead.system_maturity)}
              />
              <DetailRow label="Timeline" value={formatValue(lead.timeline)} />
              <DetailRow label="Budget" value={formatValue(lead.budget)} />
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Biggest Challenge
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {lead.challenge}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Activity Timeline
            </h2>

            {activities.length === 0 ? (
              <p className="mt-4 rounded-2xl bg-slate-50 p-5 text-sm text-slate-500">
                No activity recorded yet.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="rounded-2xl bg-slate-50 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-950">
                          {activity.title}
                        </p>

                        <p className="mt-1 text-sm text-slate-600">
                          {activity.description ||
                            activity.activity_type_display}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getActivityBadgeClass(
                          activity.activity_type,
                        )}`}
                      >
                        {activity.activity_type_display}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-slate-500">
                      {activity.performed_by_username || 'System'} ·{' '}
                      {formatDate(activity.created_at)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Status Workflow
            </h2>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                {leadStatuses.map((leadStatus) => (
                  <option key={leadStatus.value} value={leadStatus.value}>
                    {leadStatus.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleStatusUpdate}
                className="rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Update Status
              </button>
            </div>

            {statusMessage && (
              <p className="mt-3 text-sm text-slate-600">{statusMessage}</p>
            )}

            <div className="mt-6">
              <h3 className="text-sm font-bold text-slate-950">
                Status History
              </h3>

              {statusHistory.length === 0 ? (
                <p className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                  No status changes recorded yet.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {statusHistory.map((item) => (
                    <div key={item.id} className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-sm font-semibold text-slate-900">
                        {formatValue(item.old_status)} →{' '}
                        {formatValue(item.new_status)}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Changed by {item.changed_by_username || 'System'} on{' '}
                        {formatDate(item.created_at)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="lg:col-span-2">
            <LeadBookings leadId={leadId} />
          </div>
          <div className="lg:col-span-2">
            <LeadOpportunities leadId={leadId} />
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-bold text-slate-950">
              System Information
            </h2>

            <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
              <DetailRow
                label="Created Date"
                value={formatDate(lead.created_at)}
              />
              <DetailRow
                label="Last Updated"
                value={formatDate(lead.updated_at)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-2 font-medium text-slate-900">{value ?? '—'}</p>
    </div>
  );
}
