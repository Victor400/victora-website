import { useEffect, useState } from 'react';

import ActivityTimeline from '../components/crm/ActivityTimeline';
import LeadOpportunities from '../components/crm/LeadOpportunities';
import LeadBookings from '../components/discovery/LeadBookings';
import { formatDate, formatValue } from '../utils/formatters';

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

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'activity', label: 'Activity' },
  { id: 'discovery', label: 'Discovery' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'notes', label: 'Notes' },
  { id: 'system', label: 'System' },
];

export default function LeadDetail() {
  const [lead, setLead] = useState(null);
  const [statusHistory, setStatusHistory] = useState([]);
  const [activities, setActivities] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const pathParts = window.location.pathname.split('/');
  const leadId = pathParts[pathParts.length - 1];

  async function fetchLead() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/crm/leads/${leadId}/`, {
        credentials: 'include',
      });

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

  async function fetchStatusHistory() {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/crm/leads/${leadId}/status-history/`,
        {
          credentials: 'include',
        },
      );

      const data = await response.json();

      if (response.ok) {
        setStatusHistory(data.history || []);
      }
    } catch {
      setStatusHistory([]);
    }
  }

  async function fetchActivities() {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/crm/leads/${leadId}/activity/`,
        {
          credentials: 'include',
        },
      );

      const data = await response.json();

      if (response.ok) {
        setActivities(data.activities || []);
      }
    } catch {
      setActivities([]);
    }
  }

  useEffect(() => {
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

      await Promise.all([fetchStatusHistory(), fetchActivities()]);
    } catch {
      setStatusMessage('Unable to update status. Please try again.');
    }
  }

  if (errorMessage) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
          {errorMessage}
        </div>
      </section>
    );
  }

  if (!lead) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-slate-600">
          Loading lead details...
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <a
            href="/crm"
            className="text-sm font-semibold text-cyan-700 transition hover:text-cyan-800"
          >
            ← Back to CRM Dashboard
          </a>

          <div className="mt-5 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700">
                  Lead Detail
                </span>

                <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  {lead.name}
                </h1>

                <p className="mt-2 text-sm text-slate-500">{lead.email}</p>

                {lead.company && (
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {lead.company}
                  </p>
                )}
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
        </div>

        <div className="mb-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
          <div className="flex min-w-max gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-slate-950 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === 'overview' && (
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
                <DetailRow
                  label="Timeline"
                  value={formatValue(lead.timeline)}
                />
                <DetailRow label="Budget" value={formatValue(lead.budget)} />
              </div>

              <div className="mt-6 rounded-2xl bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Biggest Challenge
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {lead.challenge || '—'}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <ActivityTimeline activities={activities} />

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-slate-950">
                Status Workflow
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Update the lead’s current position in the sales pipeline.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <select
                  value={selectedStatus}
                  onChange={(event) => {
                    setSelectedStatus(event.target.value);
                    setStatusMessage('');
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 sm:flex-1"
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
                  disabled={selectedStatus === lead.status}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    selectedStatus === lead.status
                      ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                      : 'bg-slate-950 text-white hover:bg-slate-800'
                  }`}
                >
                  Update Status
                </button>
              </div>

              {statusMessage && (
                <p className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                  {statusMessage}
                </p>
              )}

              <div className="mt-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-slate-950">
                    Status History
                  </h3>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {statusHistory.length} change
                    {statusHistory.length === 1 ? '' : 's'}
                  </span>
                </div>

                {statusHistory.length === 0 ? (
                  <p className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                    No status changes recorded yet.
                  </p>
                ) : (
                  <div className="mt-3 max-h-[430px] space-y-3 overflow-y-auto pr-1">
                    {statusHistory.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <p className="text-sm font-semibold text-slate-900">
                          {formatValue(item.old_status)} →{' '}
                          {formatValue(item.new_status)}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          Changed by {item.changed_by_username || 'System'} on{' '}
                          {formatDate(item.created_at)}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'discovery' && (
          <div>
            <LeadBookings leadId={leadId} />
          </div>
        )}

        {activeTab === 'opportunities' && (
          <div>
            <LeadOpportunities leadId={leadId} />
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
                Lead Notes
              </p>

              <h2 className="mt-2 text-xl font-bold text-slate-950">
                Notes workspace
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                This tab is ready for the lead notes feature. The next step is
                connecting it to the existing CRM notes API so notes can be
                created, listed and added to the activity timeline.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No lead notes loaded yet
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Notes functionality will be connected in the next implementation
                step.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'system' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-950">
                System Information
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <DetailRow
                  label="Created Date"
                  value={formatDate(lead.created_at)}
                />
                <DetailRow
                  label="Last Updated"
                  value={formatDate(lead.updated_at)}
                />
                <DetailRow label="Lead ID" value={lead.id} />
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-950">
                  Status History
                </h2>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {statusHistory.length}
                </span>
              </div>

              {statusHistory.length === 0 ? (
                <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                  No status changes recorded yet.
                </p>
              ) : (
                <div className="mt-5 max-h-[520px] space-y-3 overflow-y-auto pr-1">
                  {statusHistory.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <p className="text-sm font-semibold text-slate-900">
                        {formatValue(item.old_status)} →{' '}
                        {formatValue(item.new_status)}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Changed by {item.changed_by_username || 'System'} on{' '}
                        {formatDate(item.created_at)}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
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

      <p className="mt-2 break-words font-medium text-slate-900">
        {value || value === 0 ? value : '—'}
      </p>
    </div>
  );
}
