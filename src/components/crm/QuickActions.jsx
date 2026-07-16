export default function QuickActions() {
  function goToTechnologyReview() {
    sessionStorage.setItem('scroll_to_technology_review', 'true');

    window.location.href = '/';
  }

  function goToDiscoveryBooking() {
    window.location.href = '/book-discovery-call';
  }

  function goToOpportunities() {
    const section = document.getElementById('opportunities');

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

      return;
    }

    window.location.href = '/crm#opportunities';
  }

  const actions = [
    {
      label: 'New Lead',
      description: 'Open the Technology Review form on the public website.',
      icon: '+',
      onClick: goToTechnologyReview,
    },
    {
      label: 'Book Discovery',
      description: 'Schedule a discovery call for a prospect.',
      icon: '☎',
      onClick: goToDiscoveryBooking,
    },
    {
      label: 'View Opportunities',
      description: 'Review the latest sales opportunities.',
      icon: '£',
      onClick: goToOpportunities,
    },
  ];

  return (
    <section className="rounded-[2rem] border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl sm:p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
          Quick Actions
        </p>

        <h2 className="mt-2 text-xl font-bold text-slate-950">
          Start a CRM action
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Create, schedule or review important sales activity.
        </p>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            onClick={action.onClick}
            className="group rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-md"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-lg font-bold text-white transition group-hover:bg-cyan-600">
              {action.icon}
            </div>

            <h3 className="mt-4 font-bold text-slate-950">{action.label}</h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {action.description}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
