import { useState } from 'react';
import logo from '../../assets/logo.png';
const navLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'Challenges', href: '/#problems', hideOnLaptop: true },
  { label: 'Approach', href: '/#approach' },
  { label: 'Case Studies', href: '/#work' },
  { label: 'About', href: '/#about', hideOnLaptop: true },
  { label: 'Contact', href: '/#contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <a
          href="/#top"
          className="group flex min-w-0 items-center gap-2 transition-transform duration-300 hover:scale-[1.02] sm:gap-3"
          aria-label="Victora Technology home"
        >
          <img
            src={logo}
            alt="Victora Technology logo"
            className="h-10 w-10 shrink-0 object-contain transition duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.45)] sm:h-12 sm:w-12 lg:h-11 lg:w-11 xl:h-14 xl:w-14"
          />

          <div className="min-w-0 leading-tight">
            <h1 className="whitespace-nowrap text-base font-extrabold tracking-tight text-slate-950 sm:text-xl lg:text-lg xl:text-2xl">
              Victora Technology
            </h1>

            <p className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[10px] xl:text-xs xl:tracking-widest">
              Software • QA • DevOps
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-4 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`whitespace-nowrap text-xs font-medium text-slate-600 transition-colors duration-200 hover:text-slate-950 xl:text-sm ${
                link.hideOnLaptop ? 'hidden xl:inline-flex' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="/#contact"
          className="hidden shrink-0 whitespace-nowrap rounded-lg bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 lg:inline-flex xl:px-5 xl:py-3 xl:text-sm"
        >
          <span className="xl:hidden">Free Review</span>
          <span className="hidden xl:inline">
            Request Free Technology Review
          </span>
        </a>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 lg:hidden"
        >
          <span className="sr-only">Toggle navigation</span>

          {isOpen ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <div className="mt-4 flex justify-center">
              <a
                href="/#contact"
                className="w-full rounded-lg bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800 sm:w-auto sm:min-w-[240px]"
                onClick={() => setIsOpen(false)}
              >
                Request Free Technology Review
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
