export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white pt-16 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700 sm:text-sm">
              About Victora
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              We help businesses turn technology into momentum
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Victora Technology partners with organisations that want reliable
              systems, smoother delivery, and technology that supports real
              business growth.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-sm">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  Built for business outcomes
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  We focus on reducing risk, improving efficiency, and helping
                  teams deliver better software with confidence.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  Practical technical expertise
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Our work brings together QA, DevOps, software engineering,
                  maintenance, and digital transformation.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  Clear, structured delivery
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  From audit to implementation, we keep the process clear,
                  focused, and aligned with your business goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
