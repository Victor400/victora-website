const problems = [
  {
    title: 'Software defects impact customer experience',
    description:
      'Quality issues can reduce customer confidence, increase support costs, and affect business reputation.',
  },
  {
    title: 'Delivery processes are slow and inefficient',
    description:
      'Manual workflows and inefficient release practices can delay projects and slow business growth.',
  },
  {
    title: 'Systems become difficult to scale',
    description:
      'As organisations grow, existing systems may struggle to support increasing demand and operational complexity.',
  },
  {
    title: 'Operational costs continue to increase',
    description:
      'Inefficient technology, duplicated effort, and outdated processes can quietly reduce profitability.',
  },
  {
    title: 'Limited visibility into progress and risk',
    description:
      'Without clear reporting and quality controls, it becomes difficult to make informed business decisions.',
  },
  {
    title: 'Legacy processes restrict innovation',
    description:
      'Businesses relying on manual or outdated systems often miss opportunities to improve efficiency and competitiveness.',
  },
];

export default function Problems() {
  return (
    <section
      id="problems"
      className="scroll-mt-28 bg-slate-50 pt-14 pb-20 sm:pt-12 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600">
            Challenges We Help Address
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Technology challenges should not limit business growth
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Victora Technology helps organisations improve software quality,
            delivery performance, operational efficiency, and technology
            reliability through practical engineering and consultancy services.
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
