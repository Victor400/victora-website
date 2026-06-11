const services = [
  {
    title: 'QA & Quality Engineering',
    description:
      'Improve software quality, reduce delivery risk, and increase confidence through testing, automation, and quality engineering practices.',
  },
  {
    title: 'DevOps & Cloud Delivery',
    description:
      'Accelerate software delivery, improve operational resilience, and optimise cloud infrastructure through modern DevOps practices.',
  },
  {
    title: 'Web Development',
    description:
      'Design and build secure, scalable web applications that improve customer experiences and support business growth.',
  },
  {
    title: 'Digital Transformation',
    description:
      'Modernise systems and business processes to increase efficiency, reduce manual effort, and enable future growth.',
  },
  {
    title: 'Maintenance & Support',
    description:
      'Protect critical business systems through proactive monitoring, updates, backups, and ongoing technical support.',
  },
  {
    title: 'Technical Consultancy',
    description:
      'Receive independent technology guidance, system reviews, and practical recommendations that support better business decisions.',
  },
];
export default function Services() {
  return (
    <section
      id="services"
      className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 pt-12 pb-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200 sm:text-sm">
            Services
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Engineering and consultancy services that support business growth
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Victora Technology helps organisations improve software quality,
            streamline delivery, modernise systems, and reduce operational risk
            through practical engineering expertise and technology consultancy.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/15 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="mb-5 h-1 w-12 rounded-full bg-cyan-300" />

              <h3 className="text-xl font-bold text-white">{service.title}</h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur">
          <p className="text-lg leading-8 text-slate-300">
            Our focus is not simply implementing technology. Every engagement is
            designed to improve reliability, efficiency, delivery performance,
            and measurable business outcomes.
          </p>
        </div>
      </div>
    </section>
  );
}
