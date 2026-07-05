import { formatSlotTime } from '../../utils/dateUtils';

export default function BookingSummary({ selectedMeeting, selectedSlot }) {
  return (
    <>
      <h3 className="text-xl font-bold text-white">📋 Booking Summary</h3>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">
            Meeting Type
          </p>
          <p className="mt-1 text-white">
            {selectedMeeting.icon} {selectedMeeting.label}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">
            Duration
          </p>
          <p className="mt-1 text-white">30 Minutes</p>
        </div>

        {selectedSlot && (
          <>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">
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
              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">
                Time
              </p>
              <p className="mt-1 text-white">{formatSlotTime(selectedSlot)}</p>
            </div>
          </>
        )}
      </div>
    </>
  );
}
