import { useState } from 'react';

import { updateDiscoveryCallManagement } from '../../services/discoveryCallService';

const callOutcomes = [
  { value: '', label: 'Select outcome' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'not_qualified', label: 'Not Qualified' },
  { value: 'needs_proposal', label: 'Needs Proposal' },
  { value: 'follow_up', label: 'Follow Up' },
  { value: 'no_show', label: 'No Show' },
];

const nextStages = [
  { value: 'none', label: 'None' },
  { value: 'send_proposal', label: 'Send Proposal' },
  { value: 'follow_up', label: 'Follow Up' },
  { value: 'nurture', label: 'Nurture' },
  { value: 'close_lost', label: 'Close Lost' },
  { value: 'convert_to_opportunity', label: 'Convert to Opportunity' },
];

export default function DiscoveryCallManagement({ booking, onUpdated }) {
  const [form, setForm] = useState({
    call_outcome: booking.call_outcome || '',
    summary: booking.summary || '',
    follow_up_required: Boolean(booking.follow_up_required),
    follow_up_date: booking.follow_up_date || '',
    follow_up_notes: booking.follow_up_notes || '',
    next_stage: booking.next_stage || 'none',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function updateField(field, value) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setIsSaving(true);
      setMessage('');
      setError('');

      const response = await updateDiscoveryCallManagement(booking.id, form);

      setMessage('Discovery call details updated successfully.');

      if (onUpdated) {
        onUpdated(response.booking);
      }
    } catch {
      setError('Unable to update discovery call details.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 rounded-2xl border border-slate-200 bg-white p-5"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
            Call Management
          </p>

          <h4 className="mt-1 text-sm font-bold text-slate-950">
            Record discovery outcome
          </h4>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          Booking #{booking.id}
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Call Outcome
          </label>

          <select
            value={form.call_outcome}
            onChange={(event) =>
              updateField('call_outcome', event.target.value)
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
          >
            {callOutcomes.map((outcome) => (
              <option key={outcome.value} value={outcome.value}>
                {outcome.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Next Stage
          </label>

          <select
            value={form.next_stage}
            onChange={(event) => updateField('next_stage', event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
          >
            {nextStages.map((stage) => (
              <option key={stage.value} value={stage.value}>
                {stage.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Summary
          </label>

          <textarea
            rows={4}
            value={form.summary}
            onChange={(event) => updateField('summary', event.target.value)}
            placeholder="Summarise what happened during the call..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={form.follow_up_required}
              onChange={(event) =>
                updateField('follow_up_required', event.target.checked)
              }
              className="h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
            />
            Follow-up required
          </label>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Follow-up Date
          </label>

          <input
            type="date"
            value={form.follow_up_date}
            onChange={(event) =>
              updateField('follow_up_date', event.target.value)
            }
            disabled={!form.follow_up_required}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Follow-up Notes
          </label>

          <textarea
            rows={3}
            value={form.follow_up_notes}
            onChange={(event) =>
              updateField('follow_up_notes', event.target.value)
            }
            disabled={!form.follow_up_required}
            placeholder="Record next action, proposal notes, or follow-up plan..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
          />
        </div>
      </div>

      {message && (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {message}
        </div>
      )}

      {error && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSaving}
        className={`mt-5 rounded-xl px-5 py-3 text-sm font-semibold transition ${
          isSaving
            ? 'cursor-not-allowed bg-slate-200 text-slate-500'
            : 'bg-slate-950 text-white hover:bg-slate-800'
        }`}
      >
        {isSaving ? 'Saving...' : 'Save Discovery Call'}
      </button>
    </form>
  );
}
