const sections = [
  {
    title: '1. Quotations and Proposals',
    content:
      'All quotations and proposals are valid for 30 days unless otherwise stated. Work will commence only after written acceptance of a proposal and any required deposit has been received.',
  },
  {
    title: '2. Payment Terms',
    content:
      'Invoices are due within five (5) calendar days of the invoice date unless otherwise agreed in writing. Payment must be made using the method specified on the invoice.',
  },
  {
    title: '3. Late Payment',
    content:
      'If payment is not received within five (5) calendar days of the invoice date, Victora Software Technology Ltd reserves the right to suspend all work until payment has been made in full. Where practical, three (3) days written notice may be provided before suspension.',
  },
  {
    title: '4. Future Work',
    content:
      'Victora Software Technology Ltd reserves the right not to commence subsequent project phases while invoices remain outstanding. Project timelines may be revised following payment delays.',
  },
  {
    title: '5. Intellectual Property',
    content:
      'Unless otherwise agreed in writing, ownership of deliverables transfers to the client only after full payment has been received. Victora Software Technology Ltd retains ownership of proprietary tools, frameworks, methodologies, and reusable components.',
  },
  {
    title: '6. Limitation of Liability',
    content:
      "Victora Software Technology Ltd's total liability shall not exceed the total fees paid for the services provided. We shall not be liable for indirect, consequential, or business interruption losses.",
  },
  {
    title: '7. Termination',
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
        <div className="border-b border-slate-200 pb-8">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700 sm:text-sm">
            Legal
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Terms of Use
          </h1>

          <p className="mt-4 text-sm font-medium text-slate-500">
            Last Updated: June 2026
          </p>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            These Terms of Use govern the use of the Victora Technology website
            and the provision of consultancy, software engineering, quality
            assurance, DevOps, and related professional services. By engaging
            Victora Software Technology Ltd, clients agree to these terms unless
            otherwise agreed in writing.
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

          <section className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950">
              8. Suspension of Services
            </h2>

            <p className="mt-4 leading-8 text-slate-700">
              During suspension for non-payment:
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
              {suspensionItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="mt-4 leading-8 text-slate-700">
              Victora Software Technology Ltd will not be liable for delays
              resulting from suspension due to unpaid invoices.
            </p>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950">
              9. Deliverables and Handover
            </h2>

            <p className="mt-4 leading-8 text-slate-700">
              Victora Software Technology Ltd reserves the right to withhold:
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
              {handoverItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="mt-4 leading-8 text-slate-700">
              until all outstanding invoices have been paid in full.
            </p>
          </section>

          <section className="rounded-3xl border border-cyan-200 bg-gradient-to-br from-cyan-50 to-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-950">
              Terms Enquiries
            </h2>

            <p className="mt-4 leading-8 text-slate-700">
              If you have questions regarding these Terms of Use, please
              contact:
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
