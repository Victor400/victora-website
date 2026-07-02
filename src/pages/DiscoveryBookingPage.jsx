export default function DiscoveryBookingPage() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-cyan-200">
              Discovery Call
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Schedule a Discovery Call
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Book a free discovery call with Victora Technology to discuss your
              software, QA, DevOps, automation, or digital transformation needs.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <p className="text-sm font-semibold text-cyan-200">
                  30 Minutes
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Focused consultation to understand your requirements.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <p className="text-sm font-semibold text-cyan-200">
                  Online Meeting
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Google Meet, Teams, Zoom or phone consultation.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white p-6 shadow-2xl">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
                Booking Form
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-950">
                Choose a suitable time
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Calendar picker, available time slots, and booking form will be
                added in the next implementation step.
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-sm font-semibold text-slate-700">
                Discovery Booking UI Placeholder
              </p>
              <p className="mt-2 text-sm text-slate-500">
                US4.5.3.2 will add calendar and time slot selection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
