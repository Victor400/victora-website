const sections = [
  {
    title: '1. Who We Are',
    content:
      'Victora Software Technology Ltd is a software consultancy providing quality assurance, DevOps, cloud delivery, web development, digital transformation, and technical consultancy services to organisations seeking to improve software quality, delivery performance, and operational efficiency.',
  },
  {
    title: '2. Information We Collect',
    content:
      'We may collect your name, email address, company information, project details, business requirements, and any information you choose to submit through our enquiry or consultation forms.',
  },
  {
    title: '3. How We Use Your Information',
    content:
      'We use your information to respond to enquiries, discuss potential projects, deliver services, maintain business communications, improve website performance, and comply with legal obligations.',
  },
  {
    title: '4. Lawful Basis for Processing',
    content:
      'We process personal information under legitimate interests, contract, legal obligations, or consent where applicable.',
  },
  {
    title: '5. Data Retention',
    content:
      'General enquiries may be retained for up to 12 months after last contact. Client and project records may be retained for up to 6 years where required for business, legal, or accounting purposes.',
  },
  {
    title: '6. Sharing Information',
    content:
      'We do not sell or trade personal information. Information may be processed by trusted hosting, cloud, email, security, or business service providers.',
  },
  {
    title: '7. Your Rights',
    content:
      'Under UK GDPR, you may request access, correction, deletion, restriction, objection, or transfer of your personal information. Requests can be sent to contact@victora-technology.com.',
  },
  {
    title: '8. Cookies',
    content:
      'We use only essential website functionality cookies where required. We do not currently use advertising cookies or behavioural tracking technologies.',
  },
  {
    title: '9. Data Security',
    content:
      'We use reasonable technical and organisational safeguards to protect personal information. Website traffic is protected using HTTPS encryption.',
  },
  {
    title: '10. Changes to this Policy',
    content:
      'We may update this Privacy Policy periodically. Updates will be published on this page with a revised effective date.',
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="border-b border-slate-200 pb-8">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700 sm:text-sm">
            Legal
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-4 text-sm font-medium text-slate-500">
            Last Updated: June 2026
          </p>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            This Privacy Policy explains how Victora Software Technology Ltd
            collects, uses, stores, and protects personal information when you
            use our website, submit an enquiry, request a consultation, or
            engage with our services.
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
              Privacy Enquiries
            </h2>

            <p className="mt-4 leading-8 text-slate-700">
              If you have questions about this Privacy Policy or how your
              personal information is handled, please contact:
            </p>

            <div className="mt-6 space-y-2">
              <p className="font-semibold text-slate-950">
                Victora Software Technology Ltd.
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
