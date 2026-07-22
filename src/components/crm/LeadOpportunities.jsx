import { useEffect, useMemo, useState } from 'react';

import {
  createOpportunity,
  deleteOpportunity,
  getLeadOpportunities,
  updateOpportunity,
} from '../../services/opportunityService';

const opportunityStages = [
  { value: 'prospect', label: 'Prospect' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'proposal', label: 'Proposal' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'won', label: 'Won' },
  { value: 'lost', label: 'Lost' },
];

const initialForm = {
  name: '',
  stage: 'prospect',
  estimated_value: '',
  probability: 0,
  expected_close_date: '',
  description: '',
};

const pipelineStages = opportunityStages.filter(
  (stage) => stage.value !== 'lost',
);

function getDefaultCloseDate() {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().split('T')[0];
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(Number(value || 0));
}

function getStageClass(stage) {
  const classes = {
    prospect: 'border-slate-200 bg-slate-100 text-slate-700',
    qualified: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    proposal: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    negotiation: 'border-amber-200 bg-amber-50 text-amber-700',
    won: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    lost: 'border-red-200 bg-red-50 text-red-700',
  };

  return classes[stage] || classes.prospect;
}

export default function LeadOpportunities({ leadId }) {
  const [opportunities, setOpportunities] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [quickActionId, setQuickActionId] = useState(null);

  async function loadOpportunities(showLoader = true) {
    try {
      if (showLoader) {
        setIsLoading(true);
      }

      setError('');

      const data = await getLeadOpportunities(leadId);
      setOpportunities(Array.isArray(data) ? data : data.results || []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      if (showLoader) {
        setIsLoading(false);
      }
    }
  }

  useEffect(() => {
    if (leadId) {
      loadOpportunities();
    }
  }, [leadId]);

  const totals = useMemo(() => {
    return opportunities.reduce(
      (result, opportunity) => ({
        pipeline: result.pipeline + Number(opportunity.estimated_value || 0),
        forecast: result.forecast + Number(opportunity.forecast_value || 0),
      }),
      {
        pipeline: 0,
        forecast: 0,
      },
    );
  }, [opportunities]);

  function updateField(field, value) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  function resetForm() {
    setForm({
      ...initialForm,
      expected_close_date: getDefaultCloseDate(),
    });
    setEditingId(null);
    setSelectedOpportunity(null);
    setShowForm(false);
  }

  function beginEdit(opportunity) {
    setForm({
      name: opportunity.name || '',
      stage: opportunity.stage || 'prospect',
      estimated_value: opportunity.estimated_value || '',
      probability: opportunity.probability ?? 0,
      expected_close_date: opportunity.expected_close_date || '',
      description: opportunity.description || '',
    });

    setEditingId(opportunity.id);
    setSelectedOpportunity(opportunity);
    setShowForm(true);
    setError('');
    setSuccessMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim()) {
      setError('Opportunity name is required.');
      return;
    }

    const probability = Number(form.probability);

    if (probability < 0 || probability > 100) {
      setError('Probability must be between 0 and 100.');
      return;
    }

    const payload = {
      lead: Number(leadId),
      name: form.name.trim(),
      stage: form.stage,
      estimated_value: form.estimated_value || '0.00',
      probability,
      expected_close_date: form.expected_close_date || null,
      description: form.description.trim(),
    };

    try {
      setIsSaving(true);
      setError('');
      setSuccessMessage('');

      if (editingId) {
        const updated = await updateOpportunity(editingId, payload);

        setOpportunities((current) =>
          current.map((item) => (item.id === updated.id ? updated : item)),
        );

        setSuccessMessage('Opportunity updated successfully.');
      } else {
        const created = await createOpportunity(payload);

        setOpportunities((current) => [created, ...current]);
        setSuccessMessage('Opportunity created successfully.');
      }

      resetForm();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleQuickStageUpdate(opportunity, stage) {
    try {
      setQuickActionId(opportunity.id);
      setError('');
      setSuccessMessage('');

      const payload = {
        lead: Number(leadId),
        name: opportunity.name,
        stage,
        estimated_value: opportunity.estimated_value || '0.00',
        probability:
          stage === 'won'
            ? 100
            : stage === 'lost'
              ? 0
              : opportunity.probability,
        expected_close_date: opportunity.expected_close_date || null,
        description: opportunity.description || '',
      };

      const updated = await updateOpportunity(opportunity.id, payload);

      setOpportunities((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );

      setSuccessMessage(
        stage === 'won'
          ? 'Opportunity marked as won.'
          : 'Opportunity marked as lost.',
      );

      if (editingId === updated.id) {
        beginEdit(updated);
      }
    } catch (requestError) {
      setError(requestError.message || 'Unable to update opportunity stage.');
    } finally {
      setQuickActionId(null);
    }
  }

  async function handleDelete(opportunityId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this opportunity?',
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(opportunityId);
      setError('');
      setSuccessMessage('');

      await deleteOpportunity(opportunityId);

      setOpportunities((current) =>
        current.filter((item) => item.id !== opportunityId),
      );

      setSuccessMessage('Opportunity deleted successfully.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
            Sales Opportunities
          </p>

          <h2 className="mt-2 text-lg font-bold text-slate-950">
            Opportunity Workspace
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage deal value, stage, probability and commercial outcomes from
            one workspace.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              setForm({
                ...initialForm,
                expected_close_date: getDefaultCloseDate(),
              });
              setSelectedOpportunity(null);
              setEditingId(null);
              setShowForm(true);
              setError('');
              setSuccessMessage('');
            }
          }}
          className="rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          {showForm ? 'Close Form' : 'Create Opportunity'}
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Opportunities
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-950">
            {opportunities.length}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Pipeline Value
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-950">
            {formatCurrency(totals.pipeline)}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Forecast Value
          </p>
          <p className="mt-2 text-2xl font-bold text-cyan-700">
            {formatCurrency(totals.forecast)}
          </p>
        </div>
      </div>

      {successMessage && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isSaving) {
              resetForm();
            }
          }}
        >
          <form
            onSubmit={handleSubmit}
            className="max-h-[95vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white p-4 shadow-2xl sm:max-h-[90vh] sm:rounded-3xl sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-bold text-slate-950">
                {editingId ? 'Manage Opportunity' : 'Create Opportunity'}
              </h3>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-sm font-semibold text-slate-500 hover:text-slate-800"
                >
                  Cancel editing
                </button>
              )}
            </div>

            {editingId && (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Pipeline Progress
                </p>

                <div className="mt-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <div className="flex min-w-max items-center gap-2">
                    {pipelineStages.map((stage, index) => {
                      const currentIndex = pipelineStages.findIndex(
                        (item) => item.value === form.stage,
                      );
                      const isActive =
                        form.stage !== 'lost' && index <= currentIndex;

                      return (
                        <div
                          key={stage.value}
                          className="flex items-center gap-2"
                        >
                          <button
                            type="button"
                            onClick={() => updateField('stage', stage.value)}
                            className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${
                              isActive
                                ? 'border-cyan-600 bg-cyan-600 text-white'
                                : 'border-slate-200 bg-white text-slate-500'
                            }`}
                          >
                            {stage.label}
                          </button>

                          {index < pipelineStages.length - 1 && (
                            <span className="text-slate-300">→</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Opportunity Name *
                </label>

                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  placeholder="CRM implementation project"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Stage
                </label>

                <select
                  value={form.stage}
                  onChange={(event) => updateField('stage', event.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                >
                  {opportunityStages.map((stage) => (
                    <option key={stage.value} value={stage.value}>
                      {stage.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Estimated Value
                </label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.estimated_value}
                  onChange={(event) =>
                    updateField('estimated_value', event.target.value)
                  }
                  placeholder="15000.00"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Probability (%)
                </label>

                <div className="rounded-xl border border-slate-300 bg-white px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      Deal confidence
                    </span>
                    <span className="rounded-full bg-cyan-50 px-3 py-1 text-sm font-bold text-cyan-700">
                      {form.probability}%
                    </span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={form.probability}
                    onChange={(event) =>
                      updateField('probability', event.target.value)
                    }
                    className="mt-3 w-full accent-cyan-600"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Expected Close Date
                </label>

                <input
                  type="date"
                  value={form.expected_close_date}
                  onChange={(event) =>
                    updateField('expected_close_date', event.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(event) =>
                    updateField('description', event.target.value)
                  }
                  placeholder="Describe the opportunity, scope and expected outcome..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-2 sm:flex-row">
                {selectedOpportunity && form.stage !== 'won' && (
                  <button
                    type="button"
                    disabled={Boolean(quickActionId) || isSaving}
                    onClick={() =>
                      handleQuickStageUpdate(selectedOpportunity, 'won')
                    }
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-60"
                  >
                    Mark Won
                  </button>
                )}

                {selectedOpportunity && form.stage !== 'lost' && (
                  <button
                    type="button"
                    disabled={Boolean(quickActionId) || isSaving}
                    onClick={() =>
                      handleQuickStageUpdate(selectedOpportunity, 'lost')
                    }
                    className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-100 disabled:opacity-60"
                  >
                    Mark Lost
                  </button>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={isSaving}
                  className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className={`rounded-xl px-5 py-3 text-sm font-semibold text-white transition ${
                    isSaving
                      ? 'cursor-wait bg-cyan-400'
                      : 'bg-slate-950 hover:bg-slate-800'
                  }`}
                >
                  {isSaving
                    ? 'Saving...'
                    : editingId
                      ? 'Save Changes'
                      : 'Create Opportunity'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {isLoading && (
        <div className="mt-6 rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">
          Loading opportunities...
        </div>
      )}

      {!isLoading && opportunities.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
          No opportunities have been created for this lead yet.
        </div>
      )}

      {!isLoading && opportunities.length > 0 && (
        <div className="mt-6 space-y-4">
          {opportunities.map((opportunity) => (
            <article
              key={opportunity.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
            >
              <button
                type="button"
                onClick={() => beginEdit(opportunity)}
                className="block w-full p-4 text-left transition hover:bg-white sm:p-5"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-bold text-slate-950">
                        {opportunity.name}
                      </h3>

                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStageClass(
                          opportunity.stage,
                        )}`}
                      >
                        {opportunity.stage_display}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Estimated
                        </p>
                        <p className="mt-1 font-semibold text-slate-900">
                          {formatCurrency(opportunity.estimated_value)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Probability
                        </p>
                        <p className="mt-1 font-semibold text-slate-900">
                          {opportunity.probability}%
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Forecast
                        </p>
                        <p className="mt-1 font-semibold text-cyan-700">
                          {formatCurrency(opportunity.forecast_value)}
                        </p>
                      </div>
                    </div>

                    {opportunity.expected_close_date && (
                      <p className="mt-4 text-sm text-slate-600">
                        Expected close: {opportunity.expected_close_date}
                      </p>
                    )}

                    {opportunity.description && (
                      <p className="mt-4 rounded-xl bg-white p-4 text-sm leading-6 text-slate-700">
                        {opportunity.description}
                      </p>
                    )}
                  </div>

                  <span className="text-sm font-semibold text-cyan-700">
                    Manage deal →
                  </span>
                </div>
              </button>

              <div className="border-t border-slate-200 bg-white px-4 py-3 sm:px-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
                  {opportunity.stage !== 'won' && (
                    <button
                      type="button"
                      disabled={quickActionId === opportunity.id}
                      onClick={() => handleQuickStageUpdate(opportunity, 'won')}
                      className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-60"
                    >
                      Mark Won
                    </button>
                  )}

                  {opportunity.stage !== 'lost' && (
                    <button
                      type="button"
                      disabled={quickActionId === opportunity.id}
                      onClick={() =>
                        handleQuickStageUpdate(opportunity, 'lost')
                      }
                      className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700 transition hover:bg-amber-100 disabled:opacity-60"
                    >
                      Mark Lost
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={deletingId === opportunity.id}
                    onClick={() => handleDelete(opportunity.id)}
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {deletingId === opportunity.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
