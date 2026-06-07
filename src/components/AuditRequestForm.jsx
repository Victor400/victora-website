import { useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

export default function AuditRequestForm() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);

    console.log('Audit request submitted:', formData);

    setFormData(initialForm);
  }

  return (
    <section id="audit" className="bg-white pt-12 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700 sm:text-sm">
              Contact Us
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Ready to improve your software delivery?
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Tell us about your project, business challenges, or technology
              goals. Whether you're looking to improve software quality,
              streamline delivery, modernise systems, or discuss a new
              initiative, we'd be happy to explore how Victora Software
              Technology can help.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="
              rounded-3xl
              border
              border-slate-200
              bg-gradient-to-br
              from-white
              to-slate-50
              p-5
              shadow-sm
              sm:p-8
            "
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="Tell us about your project, challenge, or initiative..."
                />
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  className="
                    w-full
                    rounded-lg
                    bg-slate-950
                    px-6
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    transition
                    hover:bg-slate-800
                    sm:w-auto
                    sm:min-w-[220px]
                    sm:px-8
                    sm:text-base
                  "
                >
                  Send Enquiry
                </button>
              </div>

              {submitted && (
                <p className="rounded-lg bg-cyan-50 px-4 py-3 text-sm font-medium text-cyan-700">
                  Thank you for your enquiry. Your request has been received
                  successfully. A member of the Victora Software Technology team
                  will review the information provided and respond as soon as
                  possible.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
