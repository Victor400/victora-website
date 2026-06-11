import { useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  company: '',
  website: '',
  service: '',
  urgency: '',
  message: '',
};

export default function TechnologyReviewForm() {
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

    console.log('Technology review request submitted:', formData);

    setFormData(initialForm);
  }

  return (
    <section id="contact" className="bg-white pt-12 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700 sm:text-sm">
              Technology Review
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Request a Technology Review
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Tell us about your current systems, software challenges, or
              business goals. We’ll review your information and identify
              practical ways Victora Technology can help improve reliability,
              delivery, efficiency, or digital capability.
            </p>

            <div className="mt-8 grid gap-4 text-sm text-slate-700">
              <p>✓ Software quality and testing review</p>
              <p>✓ Delivery, DevOps, and cloud assessment</p>
              <p>✓ Digital workflow and process improvement guidance</p>
              <p>✓ Practical recommendations for next steps</p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 shadow-sm sm:p-8"
          >
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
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
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Company
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    placeholder="Company name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="website"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Website / System URL
                  </label>

                  <input
                    id="website"
                    name="website"
                    type="url"
                    value={formData.website}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    placeholder="https://example.com"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    What do you need help with?
                  </label>

                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">Select an option</option>
                    <option value="qa">QA & Quality Engineering</option>
                    <option value="devops">DevOps & Cloud Delivery</option>
                    <option value="web-development">Web Development</option>
                    <option value="digital-transformation">
                      Digital Transformation
                    </option>
                    <option value="maintenance-support">
                      Maintenance & Support
                    </option>
                    <option value="technical-consultancy">
                      Technical Consultancy
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="urgency"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    How urgent is this?
                  </label>

                  <select
                    id="urgency"
                    name="urgency"
                    required
                    value={formData.urgency}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">Select urgency</option>
                    <option value="urgent">Urgent: 1–2 weeks</option>
                    <option value="soon">Soon: 1–2 months</option>
                    <option value="exploring">Exploring options</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Tell us about your challenge
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="Briefly describe your system, project, challenge, or business goal..."
                />
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  className="w-full rounded-lg bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 sm:w-auto sm:min-w-[220px] sm:px-8 sm:text-base"
                >
                  Request Review
                </button>
              </div>

              {submitted && (
                <p className="rounded-lg bg-cyan-50 px-4 py-3 text-sm font-medium text-cyan-700">
                  Thank you. Your technology review request has been received.
                  We’ll review the information and respond shortly.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
