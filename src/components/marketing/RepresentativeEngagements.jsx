const engagements = [
  {
    type: 'Featured Project',
    title: 'Victora Technology Marketing Platform',
    challenge:
      'Create a modern consultancy website that demonstrates technical capability, generates leads, and establishes Victora Technology’s online presence.',
    solution:
      'Built a responsive React and Tailwind CSS application using a sprint-based delivery approach, CI/CD automation, documentation standards, and modern UX practices.',
    outcome:
      'Responsive user experience, automated CI pipeline, Lighthouse optimisation, structured project documentation, and a production-ready deployment workflow.',
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'GitHub Actions',
      'Netlify',
    ],
  },
  {
    type: 'Representative Engagement',
    title: 'QA Automation Transformation',
    challenge:
      'A growing software team was spending significant time on manual testing, slowing releases and increasing delivery risk.',
    solution:
      'Implemented a structured quality engineering approach with automated testing and improved delivery practices.',
    outcome:
      'Reduced testing effort, improved release confidence, and accelerated software delivery cycles.',
  },
  {
    type: 'Representative Engagement',
    title: 'DevOps Transformation',
    challenge:
      'Deployment delays and manual release processes were impacting productivity and slowing feature delivery.',
    solution:
      'Introduced CI/CD workflows, deployment automation, and streamlined operational processes.',
    outcome:
      'Improved release efficiency, reduced operational overhead, and enabled faster delivery of business value.',
  },
];

export default function CaseStudies() {
  return (
    <section id="work" className="bg-white pt-12 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700 sm:text-sm">
            Projects & Representative Engagements
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Demonstrating how we solve business challenges
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Examples of real projects and representative business scenarios that
            demonstrate how Victora Software Technology Ltd. approaches software
            delivery, quality engineering, DevOps, and digital transformation.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {engagements.map((engagement) => (
            <article
              key={engagement.title}
              className={`rounded-3xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-8 ${
                engagement.type === 'Featured Project'
                  ? 'border-cyan-200 bg-gradient-to-br from-cyan-50 to-white'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <span
                className={
                  engagement.type === 'Featured Project'
                    ? 'inline-flex rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700'
                    : 'inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700'
                }
              >
                {engagement.type}
              </span>

              <h3 className="mt-4 text-xl font-bold text-slate-950">
                {engagement.title}
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                    Challenge
                  </p>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {engagement.challenge}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                    Solution
                  </p>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {engagement.solution}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                    Outcome
                  </p>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {engagement.outcome}
                  </p>
                </div>

                {engagement.technologies && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                      Technologies
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {engagement.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
          <p className="text-sm text-slate-600">
            Some engagements represent illustrative or representative scenarios
            based on common business and engineering challenges.
          </p>
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex rounded-lg bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            Discuss Your Requirements
          </a>
        </div>
      </div>
    </section>
  );
}
