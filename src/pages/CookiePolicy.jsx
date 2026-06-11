const sections = [
  {
    title: '1. What Are Cookies?',
    content:
      'Cookies are small text files stored on your device when you visit a website. They help websites function properly, improve user experience, and provide information about website usage.',
  },
  {
    title: '2. How We Use Cookies',
    content:
      'Victora Software Technology Ltd currently uses only essential cookies and similar technologies required for basic website functionality, security, and performance.',
  },
  {
    title: '3. Analytics and Advertising',
    content:
      'We do not currently use advertising cookies, behavioural tracking cookies, third-party marketing pixels, or similar technologies designed to track users across websites.',
  },
  {
    title: '4. Essential Cookies',
    content:
      'Essential cookies may be used to support secure browsing, website performance, and core technical functionality. These cookies are necessary for the website to operate correctly.',
  },
  {
    title: '5. Managing Cookies',
    content:
      'Most web browsers allow you to control, block, or delete cookies through browser settings. Disabling certain cookies may affect how some websites function.',
  },
  {
    title: '6. Third-Party Services',
    content:
      'Our website may utilise trusted third-party infrastructure providers for hosting, security, and website delivery. These providers may use technical cookies required for service operation.',
  },
  {
    title: '7. Future Changes',
    content:
      'If analytics, marketing, or additional cookie technologies are introduced in the future, this Cookie Policy will be updated accordingly and users will be informed where appropriate.',
  },
  {
    title: '8. Updates to this Policy',
    content:
      'We may update this Cookie Policy periodically to reflect changes in technology, legal requirements, or website functionality. Any updates will be published on this page together with a revised effective date.',
  },
];

export default function CookiePolicy() {
  return (
    <main className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="border-b border-slate-200 pb-8">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700 sm:text-sm">
            Legal
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Cookie Policy
          </h1>

          <p className="mt-4 text-sm font-medium text-slate-500">
            Last Updated: June 2026
          </p>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            This Cookie Policy explains how Victora Software Technology Ltd uses
            cookies and similar technologies when you visit our website. It also
            explains your choices regarding cookie management and browser
            settings.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-bold text-slate-950">
                {section.title}
              </h2>

              <p className="mt-4 leading-8 text-slate-700">{section.content}</p>
            </section>
          ))}

          <section className="rounded-3xl border border-cyan-200 bg-gradient-to-br from-cyan-50 to-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950">
              Cookie Policy Enquiries
            </h2>

            <p className="mt-4 leading-8 text-slate-700">
              If you have questions regarding this Cookie Policy or how cookies
              are used on our website, please contact:
            </p>

            <div className="mt-6 space-y-2">
              <p className="font-semibold text-slate-950">
                Victora Software Technology Ltd
              </p>

              <a
                href="mailto:contact@victora-technology.com"
                className="font-medium text-cyan-700 transition hover:text-cyan-600"
              >
                contact@victora-technology.com
              </a>

              <p className="text-slate-600">victora-technology.com</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
