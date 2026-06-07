const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We take time to understand your goals, challenges, systems, and priorities so we can identify where the greatest value can be delivered.',
  },
  {
    number: '02',
    title: 'Assessment',
    description:
      'We review current processes, technology, and delivery practices to uncover risks, gaps, and opportunities for improvement.',
  },
  {
    number: '03',
    title: 'Implementation',
    description:
      'We deliver agreed solutions with a focus on quality, reliability, efficiency, and long-term business value.',
  },
  {
    number: '04',
    title: 'Support & Optimisation',
    description:
      'We continue to support, improve, and optimise systems so your business can scale with confidence.',
  },
];

export default function HowWeWork() {
  return (
    <section
      id="approach"
      className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 pt-12 pb-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200 sm:text-sm">
            How We Work
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            A simple process designed to deliver results
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            We follow a structured approach that helps organisations reduce
            risk, improve delivery, and achieve measurable business outcomes.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/15 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400 text-sm font-bold text-slate-950">
                {step.number}
              </div>

              <h3 className="mt-6 text-xl font-bold text-white">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
