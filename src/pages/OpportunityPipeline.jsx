import { useEffect, useMemo, useState } from 'react';

import {
  getOpportunities,
  updateOpportunityStage,
} from '../services/opportunityService';

const PIPELINE_STAGES = [
  {
    value: 'prospect',
    label: 'Prospect',
    probability: 10,
    borderClass: 'border-slate-300',
    badgeClass: 'bg-slate-100 text-slate-700',
  },
  {
    value: 'qualified',
    label: 'Qualified',
    probability: 30,
    borderClass: 'border-blue-300',
    badgeClass: 'bg-blue-100 text-blue-700',
  },
  {
    value: 'proposal',
    label: 'Proposal',
    probability: 60,
    borderClass: 'border-amber-300',
    badgeClass: 'bg-amber-100 text-amber-700',
  },
  {
    value: 'negotiation',
    label: 'Negotiation',
    probability: 80,
    borderClass: 'border-violet-300',
    badgeClass: 'bg-violet-100 text-violet-700',
  },
  {
    value: 'won',
    label: 'Won',
    probability: 100,
    borderClass: 'border-emerald-300',
    badgeClass: 'bg-emerald-100 text-emerald-700',
  },
  {
    value: 'lost',
    label: 'Lost',
    probability: 0,
    borderClass: 'border-rose-300',
    badgeClass: 'bg-rose-100 text-rose-700',
  },
];

function normaliseCollection(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.results)) {
    return data.results;
  }

  return [];
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

function formatDate(value) {
  if (!value) {
    return 'No close date';
  }

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function getForecastValue(opportunity) {
  if (
    opportunity.forecast_value !== undefined &&
    opportunity.forecast_value !== null
  ) {
    return Number(opportunity.forecast_value);
  }

  return (
    Number(opportunity.estimated_value || 0) *
    (Number(opportunity.probability || 0) / 100)
  );
}

function OpportunityCard({
  opportunity,
  movingOpportunityId,
  onDragStart,
  onDragEnd,
  onStageChange,
}) {
  const isMoving = movingOpportunityId === opportunity.id;

  const leadName =
    opportunity.lead_name ||
    opportunity.lead?.name ||
    opportunity.lead?.full_name ||
    `Lead #${opportunity.lead?.id || opportunity.lead}`;

  const leadId = opportunity.lead?.id || opportunity.lead;

  return (
    <article
      draggable={!isMoving}
      onDragStart={(event) => onDragStart(event, opportunity)}
      onDragEnd={onDragEnd}
      className={`min-w-0 cursor-grab rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing ${
        isMoving ? 'opacity-50' : ''
      }`}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3
            className="truncate font-bold text-slate-900"
            title={opportunity.name}
          >
            {opportunity.name}
          </h3>

          <p className="mt-1 truncate text-sm text-slate-500" title={leadName}>
            {leadName}
          </p>
        </div>

        <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
          {opportunity.probability}%
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Deal value
          </p>

          <p className="mt-1 truncate font-bold text-slate-900">
            {formatCurrency(opportunity.estimated_value)}
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Forecast
          </p>

          <p className="mt-1 truncate font-bold text-slate-900">
            {formatCurrency(getForecastValue(opportunity))}
          </p>
        </div>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <p className="text-xs text-slate-500">Expected close</p>

        <p className="mt-1 text-sm font-semibold text-slate-700">
          {formatDate(opportunity.expected_close_date)}
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {leadId ? (
          <a
            href={`/crm/leads/${leadId}`}
            className="text-sm font-bold text-cyan-700 transition hover:text-cyan-900"
          >
            Open lead
          </a>
        ) : (
          <span className="text-sm font-semibold text-slate-400">
            No linked lead
          </span>
        )}

        <select
          value={opportunity.stage}
          disabled={isMoving}
          onChange={(event) => onStageChange(opportunity, event.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          aria-label={`Change stage for ${opportunity.name}`}
        >
          {PIPELINE_STAGES.map((stage) => (
            <option key={stage.value} value={stage.value}>
              {stage.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}

export default function OpportunityPipeline() {
  const [opportunities, setOpportunities] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [movingOpportunityId, setMovingOpportunityId] = useState(null);

  const [draggedOpportunityId, setDraggedOpportunityId] = useState(null);

  const [dragOverStage, setDragOverStage] = useState('');

  useEffect(() => {
    loadOpportunities();
  }, []);

  async function loadOpportunities() {
    try {
      setLoading(true);
      setError('');

      const data = await getOpportunities();

      setOpportunities(normaliseCollection(data));
    } catch (requestError) {
      setError(
        requestError.message || 'Unable to load the opportunity pipeline.',
      );
    } finally {
      setLoading(false);
    }
  }

  const opportunitiesByStage = useMemo(() => {
    const grouped = Object.fromEntries(
      PIPELINE_STAGES.map((stage) => [stage.value, []]),
    );

    opportunities.forEach((opportunity) => {
      if (grouped[opportunity.stage]) {
        grouped[opportunity.stage].push(opportunity);
      }
    });

    return grouped;
  }, [opportunities]);

  const metrics = useMemo(() => {
    const openOpportunities = opportunities.filter(
      (opportunity) => !['won', 'lost'].includes(opportunity.stage),
    );

    const totalPipeline = openOpportunities.reduce(
      (total, opportunity) => total + Number(opportunity.estimated_value || 0),
      0,
    );

    const forecastRevenue = openOpportunities.reduce(
      (total, opportunity) => total + getForecastValue(opportunity),
      0,
    );

    const wonRevenue = opportunities
      .filter((opportunity) => opportunity.stage === 'won')
      .reduce(
        (total, opportunity) =>
          total + Number(opportunity.estimated_value || 0),
        0,
      );

    return {
      openCount: openOpportunities.length,
      totalPipeline,
      forecastRevenue,
      wonRevenue,
    };
  }, [opportunities]);

  async function moveOpportunity(opportunity, newStage) {
    if (!opportunity || opportunity.stage === newStage) {
      setDraggedOpportunityId(null);
      setDragOverStage('');
      return;
    }

    const previousOpportunities = opportunities;

    const stageConfiguration = PIPELINE_STAGES.find(
      (stage) => stage.value === newStage,
    );

    const optimisticOpportunity = {
      ...opportunity,
      stage: newStage,
      stage_display: stageConfiguration?.label || newStage,
      probability: stageConfiguration?.probability ?? opportunity.probability,
    };

    setMovingOpportunityId(opportunity.id);
    setError('');
    setSuccessMessage('');

    setOpportunities((current) =>
      current.map((item) =>
        item.id === opportunity.id ? optimisticOpportunity : item,
      ),
    );

    try {
      const updatedOpportunity = await updateOpportunityStage(
        opportunity.id,
        newStage,
      );

      setOpportunities((current) =>
        current.map((item) =>
          item.id === updatedOpportunity.id ? updatedOpportunity : item,
        ),
      );

      setSuccessMessage(
        `${opportunity.name} moved to ${
          stageConfiguration?.label || newStage
        }.`,
      );
    } catch (requestError) {
      setOpportunities(previousOpportunities);

      setError(requestError.message || 'Unable to move the opportunity.');
    } finally {
      setMovingOpportunityId(null);
      setDraggedOpportunityId(null);
      setDragOverStage('');
    }
  }

  function handleDragStart(event, opportunity) {
    setDraggedOpportunityId(opportunity.id);

    event.dataTransfer.effectAllowed = 'move';

    event.dataTransfer.setData('text/plain', String(opportunity.id));
  }

  function handleDragEnd() {
    setDraggedOpportunityId(null);
    setDragOverStage('');
  }

  function handleDragOver(event, stage) {
    event.preventDefault();

    event.dataTransfer.dropEffect = 'move';

    setDragOverStage(stage);
  }

  function handleDragLeave(event) {
    if (event.currentTarget.contains(event.relatedTarget)) {
      return;
    }

    setDragOverStage('');
  }

  function handleDrop(event, stage) {
    event.preventDefault();

    const transferredId = Number(event.dataTransfer.getData('text/plain'));

    const opportunityId = transferredId || draggedOpportunityId;

    const opportunity = opportunities.find((item) => item.id === opportunityId);

    moveOpportunity(opportunity, stage);
  }

  if (loading) {
    return (
      <section className="min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="flex min-h-96 items-center justify-center rounded-3xl border border-slate-200 bg-white">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-cyan-500" />

            <p className="mt-4 font-semibold text-slate-600">
              Loading opportunity pipeline…
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-w-0 max-w-full overflow-hidden p-4 sm:p-6 lg:p-8">
      <div className="flex min-w-0 flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">
            Sales management
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Opportunity Pipeline
          </h1>

          <p className="mt-3 max-w-3xl text-slate-600">
            Track deals through every sales stage, review forecast revenue and
            move opportunities as conversations progress.
          </p>
        </div>

        <button
          type="button"
          onClick={loadOpportunities}
          className="inline-flex w-full shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
        >
          Refresh pipeline
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm font-semibold text-rose-700"
        >
          {error}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-semibold text-emerald-700"
        >
          {successMessage}
        </div>
      )}

      <div className="mt-8 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">
            Open opportunities
          </p>

          <p className="mt-2 break-words text-3xl font-black text-slate-950">
            {metrics.openCount}
          </p>
        </article>

        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Open pipeline</p>

          <p className="mt-2 break-words text-3xl font-black text-slate-950">
            {formatCurrency(metrics.totalPipeline)}
          </p>
        </article>

        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">
            Forecast revenue
          </p>

          <p className="mt-2 break-words text-3xl font-black text-slate-950">
            {formatCurrency(metrics.forecastRevenue)}
          </p>
        </article>

        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Won revenue</p>

          <p className="mt-2 break-words text-3xl font-black text-emerald-700">
            {formatCurrency(metrics.wonRevenue)}
          </p>
        </article>
      </div>

      {opportunities.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <h2 className="text-xl font-bold text-slate-900">
            No opportunities yet
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-slate-500">
            Create an opportunity from a lead or convert a completed discovery
            call. It will then appear in this pipeline.
          </p>
        </div>
      ) : (
        <div className="mt-8 min-w-0 max-w-full">
          <div className="grid min-w-0 grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
            {PIPELINE_STAGES.map((stage) => {
              const stageOpportunities = opportunitiesByStage[stage.value];

              const stageValue = stageOpportunities.reduce(
                (total, opportunity) =>
                  total + Number(opportunity.estimated_value || 0),
                0,
              );

              const isDragTarget = dragOverStage === stage.value;

              return (
                <section
                  key={stage.value}
                  onDragOver={(event) => handleDragOver(event, stage.value)}
                  onDragLeave={handleDragLeave}
                  onDrop={(event) => handleDrop(event, stage.value)}
                  className={`min-w-0 rounded-3xl border-t-4 bg-slate-100/80 p-3 transition ${stage.borderClass} ${
                    isDragTarget ? 'ring-4 ring-cyan-200' : ''
                  }`}
                >
                  <header className="min-w-0 rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <span
                        className={`truncate rounded-full px-3 py-1 text-xs font-bold ${stage.badgeClass}`}
                      >
                        {stage.label}
                      </span>

                      <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 px-2 text-xs font-black text-slate-700">
                        {stageOpportunities.length}
                      </span>
                    </div>

                    <p className="mt-3 break-words text-lg font-black text-slate-950">
                      {formatCurrency(stageValue)}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Default probability: {stage.probability}%
                    </p>
                  </header>

                  <div className="mt-3 space-y-3">
                    {stageOpportunities.length === 0 ? (
                      <div className="flex min-h-28 items-center justify-center rounded-2xl border border-dashed border-slate-300 px-4 py-8 text-center text-sm font-semibold text-slate-400">
                        Drop opportunities here
                      </div>
                    ) : (
                      stageOpportunities.map((opportunity) => (
                        <OpportunityCard
                          key={opportunity.id}
                          opportunity={opportunity}
                          movingOpportunityId={movingOpportunityId}
                          onDragStart={handleDragStart}
                          onDragEnd={handleDragEnd}
                          onStageChange={moveOpportunity}
                        />
                      ))
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
