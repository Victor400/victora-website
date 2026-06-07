const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#audit' },
];

const services = [
  'QA & Quality Engineering',
  'DevOps & Cloud Delivery',
  'Web Development',
  'Digital Transformation',
  'Maintenance & Support',
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Victora Technology
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
              Helping organisations improve software quality, streamline
              delivery, modernise systems, and build reliable digital platforms
              that support business growth.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
              Navigation
            </h3>

            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-300 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
              Services
            </h3>

            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service} className="text-sm text-slate-300">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Victora Technology. All rights reserved.</p>

            <a
              href="#audit"
              className="font-semibold text-cyan-300 transition hover:text-cyan-200"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
