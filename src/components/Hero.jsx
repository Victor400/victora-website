export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
            Victora Software Technology
          </span>

          <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-6xl">
            Build Reliable Software Systems That Scale With Your Business
          </h1>

          <p className="mt-8 text-lg leading-8 text-slate-300">
            Victora Technology helps organisations improve software quality,
            streamline delivery processes, and modernise technology platforms
            through QA, DevOps, and software engineering expertise.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#audit"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Request System Audit
            </a>

            <a
              href="#services"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-300">
            <span>✓ QA Consultancy</span>
            <span>✓ DevOps & Cloud</span>
            <span>✓ Digital Transformation</span>
            <span>✓ Maintenance & Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
