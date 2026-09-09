const stacks = [
  {
    category: 'Software Engineering',
    tools: ['React', 'JavaScript', 'Python', 'Django'],
  },
  {
    category: 'Quality Engineering',
    tools: ['Cypress', 'Playwright', 'Selenium', 'Postman'],
  },
  {
    category: 'Cloud & DevOps',
    tools: ['GitHub Actions', 'Docker', 'Kubernetes', 'AWS', 'Azure'],
  },
  {
    category: 'Data & Persistence',
    tools: ['PostgreSQL', 'MySQL'],
  },
];

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 pt-12 pb-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200 sm:text-sm">
            Technology Expertise
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Proven technologies supporting modern software delivery
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Our experience spans software engineering, quality assurance, cloud
            infrastructure, automation, and data technologies used to build
            reliable, scalable, and maintainable business systems.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stacks.map((stack) => (
            <article
              key={stack.category}
              className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/15 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="mb-5 h-1 w-12 rounded-full bg-cyan-300" />

              <h3 className="text-lg font-bold text-white">{stack.category}</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {stack.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm font-medium text-slate-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur">
          <p className="text-lg leading-8 text-slate-300">
            Technology alone does not deliver business value. Our focus is on
            applying the right tools, engineering practices, and delivery
            approaches to improve reliability, efficiency, and long-term
            maintainability.
          </p>
        </div>
      </div>
    </section>
  );
}
