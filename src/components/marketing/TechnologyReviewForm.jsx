import { useEffect, useState } from 'react';
import { API_ENDPOINTS } from '../../utils/constants';

const API_URL = API_ENDPOINTS.leads;

const initialForm = {
  name: '',
  email: '',
  company: '',
  website: '',
  service: '',
  system_type: '',
  company_size: '',
  system_maturity: '',
  timeline: '',
  budget: '',
  challenge: '',
};

export default function TechnologyReviewForm() {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState('');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const shouldScroll =
      sessionStorage.getItem('scroll_to_technology_review') === 'true';

    if (!shouldScroll) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      const reviewSection = document.getElementById('contact');

      if (!reviewSection) {
        return;
      }

      reviewSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

      sessionStorage.removeItem('scroll_to_technology_review');
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitError('');
    setSubmitSuccess('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            Object.values(data.errors || {})
              .flat()
              .join(' ') ||
            'Unable to submit your Technology Review request.',
        );
      }

      localStorage.setItem(
        'victora_lead',
        JSON.stringify({
          id: data.lead.id,
          name: data.lead.name,
          email: data.lead.email,
          company: data.lead.company,
        }),
      );

      setSubmitSuccess(
        data.created
          ? 'Your Technology Review request has been received.'
          : 'Your existing enquiry has been updated successfully.',
      );

      setFormData(initialForm);
    } catch (error) {
      setSubmitError(
        error.message || 'Unable to submit your request. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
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
                    Company Website (Optional)
                  </label>

                  <input
                    id="website"
                    name="website"
                    type="url"
                    value={formData.website}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    placeholder="https://yourcompany.com"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Primary Area of Interest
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
                    <option value="qa">Software Quality & Testing</option>
                    <option value="devops">DevOps & Cloud Delivery</option>
                    <option value="web_dev">Web Development</option>
                    <option value="digital_transformation">
                      Digital Transformation
                    </option>
                    <option value="maintenance">Maintenance & Support</option>
                    <option value="consultancy">Technology Consultancy</option>
                    <option value="other">Not Sure Yet</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="system_type"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    System Type
                  </label>

                  <select
                    id="system_type"
                    name="system_type"
                    required
                    value={formData.system_type}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">Select system type</option>
                    <option value="web_app">Web Application</option>
                    <option value="mobile_app">Mobile Application</option>
                    <option value="internal_system">
                      Internal Business System
                    </option>
                    <option value="ecommerce">E-commerce Platform</option>
                    <option value="cloud">Cloud Infrastructure</option>
                    <option value="qa_automation">QA/Test Automation</option>
                    <option value="not_sure">Not Sure</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="company_size"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Company Size
                  </label>

                  <select
                    id="company_size"
                    name="company_size"
                    required
                    value={formData.company_size}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">Select company size</option>
                    <option value="1_10">1–10 Employees</option>
                    <option value="11_50">11–50 Employees</option>
                    <option value="51_250">51–250 Employees</option>
                    <option value="251_plus">251+ Employees</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="system_maturity"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    System Maturity
                  </label>

                  <select
                    id="system_maturity"
                    name="system_maturity"
                    required
                    value={formData.system_maturity}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">Select maturity level</option>
                    <option value="startup">New / Startup</option>
                    <option value="growing">Growing</option>
                    <option value="established">Established</option>
                    <option value="legacy">Legacy System</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="timeline"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Project Timeline
                  </label>

                  <select
                    id="timeline"
                    name="timeline"
                    required
                    value={formData.timeline}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">Select timeline</option>
                    <option value="immediate">Immediately</option>
                    <option value="1_3_months">1–3 Months</option>
                    <option value="3_6_months">3–6 Months</option>
                    <option value="6_plus_months">6+ Months</option>
                    <option value="not_sure">Not Sure</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Estimated Budget
                  </label>

                  <select
                    id="budget"
                    name="budget"
                    required
                    value={formData.budget}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <option value="">Select budget</option>
                    <option value="under_5k">Under £5,000</option>
                    <option value="5_10k">£5,000–£10,000</option>
                    <option value="10_25k">£10,000–£25,000</option>
                    <option value="25k_plus">£25,000+</option>
                    <option value="not_sure">Not Sure</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="challenge"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Tell us about your challenge
                </label>

                <textarea
                  id="challenge"
                  name="challenge"
                  required
                  rows="5"
                  value={formData.challenge}
                  onChange={handleChange}
                  className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="Briefly describe your system, project, challenge, or business goal..."
                />
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[220px] sm:px-8 sm:text-base"
                >
                  {isSubmitting ? 'Submitting...' : 'Request Review'}
                </button>
              </div>

              {submitSuccess && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h3 className="text-base font-semibold text-emerald-800">
                        Technology Review Submitted
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-emerald-700">
                        {submitSuccess}
                      </p>

                      <p className="mt-3 text-sm text-emerald-700">
                        Ready to discuss your project? Choose a convenient time
                        for a free 30-minute Discovery Call.
                      </p>
                    </div>

                    <a
                      href="/book-discovery-call"
                      className="inline-flex shrink-0 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      Book Discovery Call →
                    </a>
                  </div>
                </div>
              )}

              {submitError && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                  <p className="text-sm font-medium text-red-700">
                    {submitError}
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
