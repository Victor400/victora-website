const navigationItems = [
  {
    label: 'Dashboard',
    href: '/crm',
    icon: '▦',
  },
  {
    label: 'Leads',
    href: '/crm#lead-pipeline',
    icon: '◎',
  },
  {
    label: 'Discovery Calls',
    href: '/crm/discovery',
    icon: '☎',
  },
  {
    label: 'Opportunities',
    href: '/crm#opportunities',
    icon: '£',
  },
  {
    label: 'Pipeline',
    href: '/crm/pipeline',
    icon: '⇄',
  },
  {
    label: 'Reports',
    href: '/crm#reports',
    icon: '▥',
  },
];

function isActivePath(href) {
  if (typeof window === 'undefined') {
    return false;
  }

  const currentPath = window.location.pathname;
  const currentHash = window.location.hash;

  if (href === '/crm') {
    return currentPath === '/crm' && !currentHash;
  }

  if (href.startsWith('/crm#')) {
    return currentPath === '/crm' && currentHash === href.replace('/crm', '');
  }

  return currentPath === href;
}

export default function CRMSidebar({ isOpen, setIsOpen }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close CRM navigation"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-800 bg-slate-950 text-white transition-transform duration-200 lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <a href="/crm" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Victora Technology"
              className="h-10 w-10 rounded-xl bg-white/10 object-contain p-2"
            />

            <div>
              <p className="font-bold text-white">Victora CRM</p>

              <p className="text-xs text-slate-400">Internal workspace</p>
            </div>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close CRM navigation"
          >
            ×
          </button>
        </div>

        <nav className="space-y-2 p-4">
          {navigationItems.map((item) => {
            const isActive = isActivePath(item.href);

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-cyan-400 text-slate-950'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-sm">
                  {item.icon}
                </span>

                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-4">
          <a
            href="/crm/book-discovery-call"
            className="flex items-center justify-center rounded-xl bg-cyan-400 px-4 py-3 text-center text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Book Discovery Call
          </a>
        </div>
      </aside>
    </>
  );
}
