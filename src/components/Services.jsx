const services = [
  {
    title: 'QA & Quality Engineering',
    description:
      'Reduce costly defects, improve reliability, and deliver better experiences for customers.',
  },
  {
    title: 'DevOps & Cloud Delivery',
    description:
      'Accelerate delivery cycles, improve operational efficiency, and support business growth.',
  },
  {
    title: 'Web Development',
    description:
      'Build modern digital platforms that help attract customers and support business objectives.',
  },
  {
    title: 'Digital Transformation',
    description:
      'Modernise processes and technology to improve productivity and long-term scalability.',
  },
  {
    title: 'Maintenance & Support',
    description:
      'Keep critical systems secure, reliable, and performing at their best.',
  },
  {
    title: 'Technical Consultancy',
    description:
      'Gain expert guidance to make informed technology decisions and reduce delivery risks.',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 pt-16 pb-20 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200 sm:text-sm">
            Services
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Technology services focused on business outcomes
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Helping organisations improve software quality, streamline delivery,
            reduce risk, and scale with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="
                rounded-2xl
                border border-white/10
                bg-white/10
                p-6
                shadow-lg
                backdrop-blur
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-cyan-300/40
                hover:bg-white/15
                hover:shadow-lg
                hover:shadow-cyan-500/10
              "
            >
              <div className="mb-5 h-1 w-12 rounded-full bg-cyan-300" />

              <h3 className="text-xl font-bold text-white">{service.title}</h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
