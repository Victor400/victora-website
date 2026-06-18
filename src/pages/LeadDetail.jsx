import { useEffect, useState } from 'react';

function formatValue(value) {
  if (!value) {
    return '—';
  }

  return String(value)
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(value) {
  if (!value) {
    return '—';
  }

  return new Date(value).toLocaleString();
}

export default function LeadDetail() {
  const [lead, setLead] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const pathParts = window.location.pathname.split('/');
  const leadId = pathParts[pathParts.length - 1];

  useEffect(() => {
    async function fetchLead() {
      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/crm/leads/${leadId}/`,
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || 'Unable to load lead details.');
        }

        setLead(data.lead);
      } catch (error) {
        setErrorMessage(
          error.message ||
            'Unable to load lead details. Please make sure the backend server is running.',
        );
      }
    }

    fetchLead();
  }, [leadId]);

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
            <h2 className="text-lg font-bold text-slate-950">Notes</h2>

            <p className="mt-4 rounded-2xl bg-slate-50 p-5 text-sm text-slate-500">
              Notes will be available in US3.2 Internal Notes System.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Status History</h2>

            <p className="mt-4 rounded-2xl bg-slate-50 p-5 text-sm text-slate-500">
              Status history will be expanded in a future workflow story.
            </p>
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
      <p className="mt-2 font-medium text-slate-900">{value || '—'}</p>
    </div>
  );
}
