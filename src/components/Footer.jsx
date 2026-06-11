import { FaLinkedin, FaGithub } from 'react-icons/fa';

const navLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'Challenges', href: '/#problems' },
  { label: 'Approach', href: '/#approach' },
  { label: 'Case Studies', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

const services = [
  'QA & Quality Engineering',
  'DevOps & Cloud Delivery',
  'Web Development',
  'Digital Transformation',
  'Maintenance & Support',
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms-of-use' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[2.2fr_1fr_1.5fr_1fr_1fr] lg:gap-24">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Victora Technology
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              Software engineering, quality assurance, DevOps, and digital
              transformation services for organisations seeking reliable,
              scalable, and business-focused technology solutions.
            </p>

            <a
              href="/#contact"
              className="mt-6 inline-flex rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Request Free Technology Review
            </a>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
              Navigation
            </h3>

            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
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
                <li key={service} className="text-sm leading-6 text-slate-300">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
              Legal
            </h3>

            <ul className="mt-4 space-y-3">
              {legalLinks.map((link) => (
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
              Connect
            </h3>

            <div className="mt-4 flex items-center gap-5">
              <a
                href="https://linkedin.com/in/YOUR-LINKEDIN"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-slate-300 transition hover:text-cyan-300"
              >
                <FaLinkedin size={24} />
              </a>

              <a
                href="https://github.com/YOUR-GITHUB"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-slate-300 transition hover:text-cyan-300"
              >
                <FaGithub size={24} />
              </a>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Follow our latest projects, engineering insights, and professional
              updates.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Victora Software Technology Ltd. All rights reserved.</p>

            <p className="text-slate-500">
              Software Engineering • Quality Assurance • DevOps
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
