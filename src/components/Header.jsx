import { useState } from 'react';
import logo from '../assets/logo.png';

const navLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'Challenges', href: '/#problems' },
  { label: 'Approach', href: '/#approach' },
  { label: 'Case Studies', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
  { label: 'CRM', href: '/crm', highlight: true },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8"
        aria-label="Main navigation"
      >
        <a
          href="/#top"
          className="group flex min-w-0 items-center gap-3 transition-transform duration-300 ease-out hover:scale-[1.03] sm:gap-4"
          aria-label="Victora Technology home"
        >
          <img
            src={logo}
            alt="Victora Technology logo"
            className="h-10 w-10 shrink-0 object-contain transition-all duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.45)] sm:h-12 sm:w-12 lg:h-14 lg:w-14"
          />

          <div className="min-w-0 leading-tight">
            <h1 className="text-lg font-extrabold tracking-tight text-slate-950 sm:text-2xl">
              Victora Technology
            </h1>

            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs sm:tracking-widest">
              Software • QA • DevOps
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-slate-950"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="/#contact"
          className="hidden rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 lg:inline-flex"
        >
          Request Free Technology Review
        </a>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-50 lg:hidden"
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
