import { useMemo, useState } from 'react';

import { formatDate } from '../../utils/formatters';

const INITIAL_ACTIVITY_LIMIT = 5;
const LOAD_MORE_AMOUNT = 5;

const activityOptions = [
  { value: 'all', label: 'All Activities' },
  { value: 'lead_created', label: 'Lead Created' },
  { value: 'status_changed', label: 'Status Changes' },
  { value: 'discovery_call', label: 'Discovery Calls' },
  { value: 'email_sent', label: 'Emails' },
  { value: 'note_added', label: 'Notes' },
  { value: 'proposal_sent', label: 'Proposals' },
  { value: 'proposal_viewed', label: 'Proposal Views' },
  { value: 'task_created', label: 'Tasks' },
  { value: 'opportunity', label: 'Opportunities' },
];

function getActivityPresentation(activityType) {
  const presentations = {
    lead_created: {
      icon: '●',
      iconClass: 'bg-emerald-100 text-emerald-700',
      badgeClass: 'bg-emerald-50 text-emerald-700',
    },
    email_sent: {
      icon: '✉',
      iconClass: 'bg-blue-100 text-blue-700',
      badgeClass: 'bg-blue-50 text-blue-700',
    },
    status_changed: {
      icon: '↻',
      iconClass: 'bg-orange-100 text-orange-700',
      badgeClass: 'bg-orange-50 text-orange-700',
    },
    note_added: {
      icon: '✎',
      iconClass: 'bg-purple-100 text-purple-700',
      badgeClass: 'bg-purple-50 text-purple-700',
    },
    discovery_call: {
      icon: '☎',
      iconClass: 'bg-cyan-100 text-cyan-700',
      badgeClass: 'bg-cyan-50 text-cyan-700',
    },
    proposal_sent: {
      icon: '▣',
      iconClass: 'bg-indigo-100 text-indigo-700',
      badgeClass: 'bg-indigo-50 text-indigo-700',
    },
    proposal_viewed: {
      icon: '◉',
      iconClass: 'bg-indigo-100 text-indigo-700',
      badgeClass: 'bg-indigo-50 text-indigo-700',
    },
    task_created: {
      icon: '✓',
      iconClass: 'bg-slate-200 text-slate-700',
      badgeClass: 'bg-slate-100 text-slate-700',
    },
    opportunity: {
      icon: '£',
      iconClass: 'bg-amber-100 text-amber-700',
      badgeClass: 'bg-amber-50 text-amber-700',
    },
  };

  return (
    presentations[activityType] || {
      icon: '•',
      iconClass: 'bg-slate-100 text-slate-700',
      badgeClass: 'bg-slate-100 text-slate-700',
    }
  );
}

function getActivityPreview(activity) {
  if (!activity.description) {
    return activity.activity_type_display || 'CRM activity recorded.';
  }

  const firstLine = activity.description.split('\n')[0];

  if (firstLine.length <= 95) {
    return firstLine;
  }

  return `${firstLine.slice(0, 95)}…`;
}

export default function ActivityTimeline({ activities = [] }) {
  const [selectedType, setSelectedType] = useState('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_ACTIVITY_LIMIT);
  const [expandedIds, setExpandedIds] = useState([]);

  const filteredActivities = useMemo(() => {
    if (selectedType === 'all') {
      return activities;
    }

    return activities.filter(
      (activity) => activity.activity_type === selectedType,
    );
  }, [activities, selectedType]);

  // The API returns activities newest first.
  const visibleActivities = filteredActivities.slice(0, visibleCount);
  const hasMore = visibleCount < filteredActivities.length;

  function handleFilterChange(event) {
    setSelectedType(event.target.value);
    setVisibleCount(INITIAL_ACTIVITY_LIMIT);
    setExpandedIds([]);
  }

  function toggleActivity(activityId) {
    setExpandedIds((currentIds) =>
      currentIds.includes(activityId)
        ? currentIds.filter((id) => id !== activityId)
        : [...currentIds, activityId],
    );
  }

  return (
    <section className="flex h-[640px] min-h-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Fixed timeline header and activity filter */}
      <div className="flex shrink-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950">
            Activity Timeline
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Recent lead, discovery, email and sales activity.
          </p>
        </div>

        <select
          value={selectedType}
          onChange={handleFilterChange}
          aria-label="Filter activities"
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 sm:w-auto"
        >
          {activityOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Empty state */}
      {filteredActivities.length === 0 ? (
        <div className="mt-5 flex min-h-0 flex-1 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm text-slate-500">
          No activities match the selected filter.
        </div>
      ) : (
        <>
          {/* Independently scrollable activity list */}
          <div
            role="region"
            aria-label="Activity entries"
            className="mt-4 min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain pr-1 sm:pr-2"
          >
            {visibleActivities.map((activity) => {
              const presentation = getActivityPresentation(
                activity.activity_type,
              );
              const isExpanded = expandedIds.includes(activity.id);
              const hasDetails = Boolean(activity.description);

              return (
                <article
                  key={activity.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-slate-300 hover:bg-white"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${presentation.iconClass}`}
                      aria-hidden="true"
                    >
                      {presentation.icon}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-slate-950">
                            {activity.title}
                          </h3>

                          {!isExpanded && (
                            <p className="mt-0.5 text-xs leading-5 text-slate-600">
                              {getActivityPreview(activity)}
                            </p>
                          )}
                        </div>

                        <span
                          className={`inline-flex w-fit shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${presentation.badgeClass}`}
                        >
                          {activity.activity_type_display}
                        </span>
                      </div>

                      {isExpanded && hasDetails && (
                        <div className="mt-2 whitespace-pre-line rounded-lg border border-slate-200 bg-white p-2.5 text-xs leading-5 text-slate-700">
                          {activity.description}
                        </div>
                      )}

                      <div className="mt-2 flex flex-col gap-1.5 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                        <p>
                          {activity.performed_by_username || 'System'} ·{' '}
                          {formatDate(activity.created_at)}
                        </p>

                        {hasDetails && (
                          <button
                            type="button"
                            onClick={() => toggleActivity(activity.id)}
                            aria-expanded={isExpanded}
                            className="w-fit font-semibold text-cyan-700 transition hover:text-cyan-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
                          >
                            {isExpanded ? 'Hide details' : 'View details'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Fixed timeline footer and pagination */}
          <div className="mt-4 flex shrink-0 flex-col gap-3 border-t border-slate-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500" aria-live="polite">
              Showing {visibleActivities.length} of {filteredActivities.length}{' '}
              activities
            </p>

            {hasMore && (
              <button
                type="button"
                onClick={() =>
                  setVisibleCount(
                    (currentCount) => currentCount + LOAD_MORE_AMOUNT,
                  )
                }
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
              >
                Load More
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
