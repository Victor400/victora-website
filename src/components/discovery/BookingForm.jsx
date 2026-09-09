export default function BookingForm({
  bookingForm,
  handleFormChange,
  handleSubmit,
  isFormValid,
  selectedSlot,
  isSubmitting,
  bookingSuccess,
  bookingError,
}) {
  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
        Step 3
      </p>

      <h3 className="mt-2 text-xl font-bold text-white">Your Details</h3>

      <p className="mt-2 text-sm text-slate-300">
        Complete your information to confirm your discovery call.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Full Name *
          </label>

          <input
            type="text"
            placeholder="John Smith"
            required
            value={bookingForm.fullName}
            onChange={(event) =>
              handleFormChange('fullName', event.target.value)
            }
            className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Email Address *
          </label>

          <input
            type="email"
            placeholder="john@company.com"
            required
            value={bookingForm.email}
            onChange={(event) => handleFormChange('email', event.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Company Name *
          </label>

          <input
            type="text"
            placeholder="Victora Technology Ltd"
            required
            value={bookingForm.company}
            onChange={(event) =>
              handleFormChange('company', event.target.value)
            }
            className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Phone Number
          </label>

          <input
            type="tel"
            placeholder="+44..."
            value={bookingForm.phone}
            onChange={(event) => handleFormChange('phone', event.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Tell us about your project
          </label>

          <textarea
            rows={5}
            placeholder="Briefly describe your project, current systems or challenges..."
            value={bookingForm.notes}
            onChange={(event) => handleFormChange('notes', event.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
          />
        </div>

        <button
          type="submit"
          disabled={!isFormValid || isSubmitting}
          className={`w-full rounded-xl py-4 text-sm font-semibold transition ${
            isFormValid && !isSubmitting
              ? 'bg-cyan-500 text-white hover:bg-cyan-600'
              : 'cursor-not-allowed bg-slate-700 text-slate-400'
          }`}
        >
          {isSubmitting
            ? 'Booking Discovery Call...'
            : selectedSlot
              ? 'Book Discovery Call'
              : 'Select a Time Slot First'}
        </button>

        {bookingSuccess && (
          <div className="rounded-xl border border-green-400/30 bg-green-500/10 p-4 text-sm text-green-100">
            ✅ Discovery call booked successfully.
          </div>
        )}

        {bookingError && (
          <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100">
            {bookingError}
          </div>
        )}
      </form>
    </div>
  );
}
