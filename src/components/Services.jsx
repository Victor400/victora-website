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
    <section id="services" className="bg-white pt-20 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600">
            Services
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Technology services focused on business outcomes
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Helping organisations improve software quality, streamline delivery,
            reduce risk, and scale with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-slate-950">
                {service.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
