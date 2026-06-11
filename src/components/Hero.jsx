export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200 sm:text-sm">
            Victora Software Technology
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Helping Organisations Improve Software Quality, Delivery
            Performance, and Business Growth
          </h1>

          <p className="mt-6 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            We help businesses reduce delivery risk, improve operational
            efficiency, modernise technology platforms, and build reliable
            software through quality engineering, DevOps, cloud solutions, and
            digital transformation expertise.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="#contact"
              className="w-full max-w-[280px] rounded-lg bg-cyan-400 px-6 py-3 text-center font-semibold text-slate-950 transition hover:bg-cyan-300 sm:w-auto"
            >
              Request Free Technology Review
            </a>

            <a
              href="#services"
              className="w-full max-w-[280px] rounded-lg border border-white/20 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              View Our Services
            </a>
          </div>

          <div className="mt-8 grid gap-3 text-sm font-medium text-slate-300 sm:flex sm:flex-wrap sm:justify-center sm:gap-6">
            <span>✓ Quality Engineering</span>
            <span>✓ DevOps & Cloud Delivery</span>
            <span>✓ Web Development</span>
            <span>✓ Digital Transformation</span>
          </div>
        </div>
      </div>
    </section>
  );
}
