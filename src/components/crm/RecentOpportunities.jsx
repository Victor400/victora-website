function formatCurrency(value) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

function formatStage(value) {
  if (!value) {
    return 'Unknown';
  }

  return value
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export default function RecentOpportunities({ opportunities = [] }) {
  return (
    <section
      id="opportunities"
      className="rounded-[2rem] border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
            Sales
          </p>

          <h2 className="mt-2 text-xl font-bold text-slate-950">
            Recent Opportunities
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            The latest commercial opportunities in the pipeline.
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
          {opportunities.length}
        </span>
      </div>

      {opportunities.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500">
          No opportunities have been created yet.
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {opportunities.map((opportunity) => (
            <a
              key={opportunity.id}
              href={`/crm/leads/${opportunity.lead}`}
              className="block rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-cyan-300 hover:bg-cyan-50/40"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-bold text-slate-950">
                    {opportunity.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {opportunity.lead_name || 'Linked CRM lead'}
                  </p>
                </div>

                <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {opportunity.stage_display || formatStage(opportunity.stage)}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Value
                  </p>

                  <p className="mt-1 font-bold text-slate-900">
                    {formatCurrency(opportunity.estimated_value)}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Probability
                  </p>

                  <p className="mt-1 font-bold text-slate-900">
                    {opportunity.probability}%
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Forecast
                  </p>

                  <p className="mt-1 font-bold text-cyan-700">
                    {formatCurrency(opportunity.forecast_value)}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
