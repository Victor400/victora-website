function formatDateTime(value) {
  if (!value) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

export default function UpcomingDiscoveryCalls({ bookings = [] }) {
  return (
    <section className="rounded-[2rem] border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
            Discovery
          </p>

          <h2 className="mt-2 text-xl font-bold text-slate-950">
            Upcoming Discovery Calls
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            The next scheduled conversations in the CRM.
          </p>
        </div>

        <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-800">
          {bookings.length}
        </span>
      </div>

      {bookings.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500">
          No upcoming discovery calls.
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {bookings.map((booking) => (
            <a
              key={booking.id}
              href={`/crm/leads/${booking.lead_id}`}
              className="block rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-cyan-300 hover:bg-cyan-50/40"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-bold text-slate-950">
                    {booking.lead_name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {booking.lead_email}
                  </p>
                </div>

                <span className="w-fit rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
                  {booking.meeting_type_display}
                </span>
              </div>

              <p className="mt-3 text-sm font-semibold text-slate-700">
                {formatDateTime(booking.scheduled_at)}
              </p>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
