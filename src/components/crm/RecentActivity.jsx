function formatDateTime(value) {
  if (!value) {
    return '';
  }

  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function getActivitySymbol(activityType) {
  const symbols = {
    lead_created: '●',
    note_added: '✎',
    email_sent: '✉',
    status_changed: '↻',
    discovery_call: '☎',
    opportunity_created: '£',
    opportunity_updated: '£',
    opportunity_stage_changed: '↗',
    opportunity_deleted: '×',
    proposal_sent: '▣',
    proposal_viewed: '◉',
    task_created: '✓',
  };

  return symbols[activityType] || '•';
}

export default function RecentActivity({ activities = [] }) {
  return (
    <section className="rounded-[2rem] border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
            CRM Activity
          </p>

          <h2 className="mt-2 text-xl font-bold text-slate-950">
            Recent Activity
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest lead, discovery and opportunity events.
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
          {activities.length}
        </span>
      </div>

      {activities.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500">
          No recent CRM activity.
        </div>
      ) : (
        <div className="mt-5 max-h-[520px] space-y-3 overflow-y-auto pr-1">
          {activities.map((activity) => (
            <a
              key={activity.id}
              href={`/crm/leads/${activity.lead}`}
              className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-cyan-300 hover:bg-cyan-50/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
                {getActivitySymbol(activity.activity_type)}
              </span>

              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-950">
                  {activity.title}
                </h3>

                {activity.description && (
                  <p className="mt-1 line-clamp-2 text-sm leading-5 text-slate-600">
                    {activity.description}
                  </p>
                )}

                <p className="mt-2 text-xs text-slate-500">
                  {activity.lead_name || 'CRM lead'} ·{' '}
                  {formatDateTime(activity.created_at)}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
