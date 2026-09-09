import { formatSlotTime } from '../../utils/dateUtils';

export default function BookingConfirmation({
  selectedMeeting,
  selectedSlot,
  bookingForm,
  onBookAnother,
}) {
  return (
    <div className="rounded-2xl border border-green-400/30 bg-green-500/10 p-6 shadow-lg shadow-green-900/20">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-400 text-2xl text-slate-950">
        ✓
      </div>

      <h2 className="mt-5 text-2xl font-bold text-white">
        Discovery Call Booked
      </h2>

      <p className="mt-3 text-sm leading-6 text-green-100">
        Thank you, {bookingForm.fullName}. Your discovery call has been
        scheduled successfully.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-green-200">
            Meeting Type
          </p>
          <p className="mt-1 text-white">
            {selectedMeeting.icon} {selectedMeeting.label}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-green-200">
            Duration
          </p>
          <p className="mt-1 text-white">30 Minutes</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-green-200">
            Date
          </p>
          <p className="mt-1 text-white">
            {new Date(selectedSlot).toLocaleDateString('en-GB', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-green-200">
            Time
          </p>
          <p className="mt-1 text-white">{formatSlotTime(selectedSlot)}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-green-200">
            Name
          </p>
          <p className="mt-1 text-white">{bookingForm.fullName}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-green-200">
            Email
          </p>
          <p className="mt-1 text-white">{bookingForm.email}</p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-green-300/30 bg-white/5 p-4">
        <p className="font-semibold text-white">What happens next?</p>

        <p className="mt-2 text-sm leading-6 text-green-100">
          A confirmation email and calendar invite will be added in the next
          implementation step.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href="/"
          className="inline-flex justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
        >
          Back to Home
        </a>

        <button
          type="button"
          onClick={onBookAnother}
          className="inline-flex justify-center rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
        >
          Book Another Call
        </button>
      </div>
    </div>
  );
}
