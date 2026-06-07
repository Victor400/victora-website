const sections = [
  {
    title: 'Introduction',
    content:
      'These Terms of Use govern the use of the Victora Software Technology Ltd. website and the provision of consultancy, software engineering, quality assurance, DevOps, and related professional services. By engaging Victora Software Technology Ltd, clients agree to these terms unless otherwise agreed in writing.',
  },
  {
    title: 'Quotations and Proposals',
    content:
      'All quotations and proposals are valid for 30 days unless otherwise stated. Work will commence only after written acceptance of a proposal and any required deposit has been received.',
  },
  {
    title: 'Payment Terms',
    content:
      'Invoices are due within five (5) calendar days of the invoice date unless otherwise agreed in writing. Payment must be made using the method specified on the invoice.',
  },
  {
    title: 'Late Payment',
    content:
      'If payment is not received within five (5) calendar days of the invoice date, Victora Software Technology Ltd. reserves the right to suspend all work until payment has been made in full. Where practical, a written reminder may be issued prior to suspension. Victora Software Technology Ltd. reserves the right to provide three (3) days written notice before suspending services.',
  },
  {
    title: 'Future Work',
    content:
      'Victora Software Technology Ltd. reserves the right not to commence subsequent project phases while invoices remain outstanding. Project timelines may be revised following payment delays.',
  },
  {
    title: 'Intellectual Property',
    content:
      'Unless otherwise agreed in writing, ownership of deliverables transfers to the client only after full payment has been received. Victora Software Technology Ltd. retains ownership of proprietary tools, frameworks, methodologies, and reusable components.',
  },
  {
    title: 'Limitation of Liability',
    content:
      "Victora Software Technology Ltd.'s total liability shall not exceed the total fees paid for the services provided. Victora Software Technology Ltd. shall not be liable for indirect, consequential, or business interruption losses.",
  },
  {
    title: 'Termination',
    content:
      'Either party may terminate an engagement with written notice. Outstanding invoices remain payable upon termination.',
  },
];

const suspensionItems = [
  'Project work may be paused',
  'Scheduled deliverables may be delayed',
  'Meetings may be postponed',
  'Development activity may cease',
  'Support services may be suspended',
];

const handoverItems = [
  'Source code',
  'Documentation',
  'Design assets',
  'Deployment credentials',
  'Project deliverables',
];

export default function TermsOfUse() {
  return (
    <main className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700 sm:text-sm">
          Legal
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          Terms of Use
        </h1>

        <p className="mt-4 text-slate-600">Last Updated: June 2026</p>

        <div className="mt-10 space-y-8 text-slate-700">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-bold text-slate-950">
                {section.title}
              </h2>
              <p className="mt-3 leading-7">{section.content}</p>
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-bold text-slate-950">
              Suspension of Services
            </h2>
            <p className="mt-3 leading-7">During suspension for non-payment:</p>

            <ul className="mt-4 list-disc space-y-2 pl-6">
              {suspensionItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="mt-4 leading-7">
              Victora Software Technology Ltd. will not be liable for delays
              resulting from suspension due to unpaid invoices.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-950">
              Deliverables and Handover
            </h2>
            <p className="mt-3 leading-7">
              Victora Software Technology Ltd. reserves the right to withhold:
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-6">
              {handoverItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="mt-4 leading-7">
              until all outstanding invoices have been paid in full.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-950">Contact</h2>

            <p className="mt-3 leading-7">Victora Software Technology Ltd.</p>

            <p className="mt-2 leading-7">
              Email:{' '}
              <a
                href="mailto:contact@victoratechnology.com"
                className="font-semibold text-cyan-700 hover:text-cyan-600"
              >
                contact@victoratechnology.com
              </a>
            </p>

            <p className="mt-2 leading-7">Website: victoratechnology.com</p>
          </section>
        </div>
      </div>
    </main>
  );
}
