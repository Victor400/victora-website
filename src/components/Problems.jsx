const problems = [
  {
    title: 'Projects take longer than expected',
    description:
      'Delays and missed deadlines can slow growth, frustrate customers, and increase delivery costs.',
  },
  {
    title: 'Software issues reach customers',
    description:
      'Unexpected problems can damage trust, create support pressure, and affect your reputation.',
  },
  {
    title: 'Manual processes waste valuable time',
    description:
      'Teams lose hours on repetitive work that could be automated or improved.',
  },
  {
    title: 'Systems struggle as the business grows',
    description:
      'What worked before may become slow, unreliable, or difficult to manage as demand increases.',
  },
  {
    title: 'Poor visibility into delivery progress',
    description:
      'Without clear reporting, it becomes harder to understand progress, risks, and priorities.',
  },
  {
    title: 'Operational costs keep rising',
    description:
      'Inefficient systems and workflows can quietly increase costs and reduce profitability.',
  },
];

export default function Problems() {
  return (
    <section
      id="problems"
      className="scroll-mt-28 bg-slate-50 pt-14 pb-20 sm:pt-16 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600">
            Problems We Solve
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Business challenges should not slow your growth
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Victora Technology helps organisations remove the barriers that
            affect delivery, reliability, customer trust, and operational
            efficiency.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => (
            <article
              key={problem.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-lg font-bold text-cyan-700">
                ✓
              </div>

              <h3 className="text-lg font-bold text-slate-950">
                {problem.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {problem.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
