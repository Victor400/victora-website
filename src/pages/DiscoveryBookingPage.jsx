import { useEffect, useMemo, useState } from 'react';

const meetingTypes = [
  {
    value: 'google_meet',
    label: 'Google Meet',
    description: 'Best for quick browser-based calls.',
  },
  {
    value: 'microsoft_teams',
    label: 'Microsoft Teams',
    description: 'Ideal for business and corporate meetings.',
  },
  {
    value: 'zoom',
    label: 'Zoom',
    description: 'Use Zoom if preferred by your organisation.',
  },
  {
    value: 'phone',
    label: 'Phone Call',
    description: 'Speak directly by phone.',
  },
];

const AVAILABILITY_API_URL =
  'http://localhost:8000/api/discovery-calls/availability/';

function formatDateForInput(date) {
  return date.toISOString().split('T')[0];
}

function formatSlotTime(slot) {
  return new Date(slot).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function DiscoveryBookingPage() {
  const today = formatDateForInput(new Date());

  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedMeetingType, setSelectedMeetingType] = useState('google_meet');
  const [isLoadingSlots, setIsLoadingSlots] = useState(true);
  const [slotError, setSlotError] = useState('');

  useEffect(() => {
    async function fetchAvailability() {
      try {
        setIsLoadingSlots(true);
        setSlotError('');

        const response = await fetch(AVAILABILITY_API_URL);

        if (!response.ok) {
          throw new Error('Unable to load availability.');
        }

        const data = await response.json();
        setAvailableSlots(data.available_slots || []);
      } catch {
        setSlotError(
          'Unable to load available time slots. Please try again later.',
        );
      } finally {
        setIsLoadingSlots(false);
      }
    }

    fetchAvailability();
  }, []);

  const slotsForSelectedDate = useMemo(() => {
    return availableSlots.filter((slot) => slot.startsWith(selectedDate));
  }, [availableSlots, selectedDate]);

  const selectedMeetingLabel =
    meetingTypes.find((meeting) => meeting.value === selectedMeetingType)
      ?.label || 'Google Meet';

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div>
            <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-cyan-200">
              Discovery Call
            </span>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Schedule a Discovery Call
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Book a free discovery call with Victora Technology to discuss your
              software, QA, DevOps, automation, or digital transformation needs.
            </p>

            <div className="mt-8 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
                <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
                  Meeting Duration
                </p>

                <h3 className="mt-3 text-2xl font-bold text-white">
                  30 Minutes
                </h3>

                <p className="mt-2 text-sm text-slate-300">
                  Free technology consultation to understand your business,
                  current systems and transformation goals.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
                <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
                  Step 1
                </p>

                <h3 className="mt-2 text-xl font-bold text-white">
                  Choose Meeting Type
                </h3>

                <p className="mt-2 text-sm text-slate-300">
                  Select how you would like to meet with Victora Technology.
                </p>

                <div className="mt-5 space-y-3">
                  {meetingTypes.map((type) => {
                    const selected = selectedMeetingType === type.value;

                    return (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setSelectedMeetingType(type.value)}
                        className={`w-full rounded-xl border p-4 text-left transition-all duration-300 ${
                          selected
                            ? 'border-cyan-400 bg-cyan-500/20 shadow-lg shadow-cyan-500/20'
                            : 'border-white/10 bg-white/5 hover:border-cyan-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="font-semibold text-white">
                              {type.label}
                            </h4>

                            <p className="mt-1 text-xs text-slate-300">
                              {type.description}
                            </p>
                          </div>

                          {selected && (
                            <div className="rounded-full bg-cyan-400 px-2 py-1 text-xs font-bold text-slate-950">
                              ✓
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/20 bg-white/10 p-4 shadow-2xl shadow-cyan-900/30 backdrop-blur-xl sm:rounded-[2rem] sm:p-6 lg:p-8">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />

            <div className="relative z-10">
              <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
                  Step 2
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white">
                  Choose Date & Time
                </h2>

                <p className="mt-2 text-sm text-slate-300">
                  Select an available date and one of the available meeting
                  times.
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-lg">
                  <label
                    htmlFor="booking-date"
                    className="text-sm font-semibold text-white"
                  >
                    Select date
                  </label>

                  <input
                    id="booking-date"
                    type="date"
                    min={today}
                    value={selectedDate}
                    onChange={(event) => {
                      setSelectedDate(event.target.value);
                      setSelectedSlot('');
                    }}
                    className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />

                  <p className="mt-4 text-xs leading-5 text-slate-300">
                    Available slots are loaded from the booking system and shown
                    in UK time. Weekends are excluded.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-lg">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Available Time Slots
                      </p>

                      <p className="mt-1 text-xs text-slate-300">
                        {isLoadingSlots
                          ? 'Loading available appointments...'
                          : `${slotsForSelectedDate.length} slot${
                              slotsForSelectedDate.length === 1 ? '' : 's'
                            } available`}
                      </p>
                    </div>

                    {selectedSlot && (
                      <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-semibold text-cyan-200">
                        Selected
                      </span>
                    )}
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                    {isLoadingSlots &&
                      Array.from({ length: 4 }).map((_, index) => (
                        <div
                          key={index}
                          className="h-12 animate-pulse rounded-xl border border-white/10 bg-white/10"
                        />
                      ))}

                    {!isLoadingSlots &&
                      !slotError &&
                      slotsForSelectedDate.map((slot) => {
                        const isSelected = selectedSlot === slot;

                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                              isSelected
                                ? 'border-cyan-400 bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                                : 'border-white/20 bg-white/20 text-white backdrop-blur-md hover:border-cyan-300 hover:bg-cyan-400/20'
                            }`}
                          >
                            {formatSlotTime(slot)}
                          </button>
                        );
                      })}

                    {!isLoadingSlots && slotError && (
                      <div className="rounded-xl border border-red-300/30 bg-red-500/10 p-5 text-center text-sm text-red-100 sm:col-span-2">
                        {slotError}
                      </div>
                    )}

                    {!isLoadingSlots &&
                      !slotError &&
                      slotsForSelectedDate.length === 0 && (
                        <div className="rounded-xl border border-dashed border-white/30 bg-white/10 p-5 text-center text-sm text-slate-300 sm:col-span-2">
                          No available slots for this date. Please choose
                          another working day.
                        </div>
                      )}
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6 backdrop-blur-lg">
                <h3 className="text-lg font-semibold text-white">
                  Booking Summary
                </h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-cyan-200">
                      Meeting Type
                    </p>

                    <p className="mt-1 text-white">{selectedMeetingLabel}</p>
                  </div>

                  {selectedSlot && (
                    <>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-cyan-200">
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
                        <p className="text-xs uppercase tracking-wide text-cyan-200">
                          Time
                        </p>

                        <p className="mt-1 text-white">
                          {formatSlotTime(selectedSlot)}
                        </p>
                      </div>
                    </>
                  )}

                  <div>
                    <p className="text-xs uppercase tracking-wide text-cyan-200">
                      Duration
                    </p>

                    <p className="mt-1 text-white">30 Minutes</p>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-dashed border-cyan-300/20 bg-white/5 p-4">
                  <p className="font-semibold text-white">Next Step</p>

                  <p className="mt-2 text-sm text-slate-300">
                    Complete your contact details to confirm your discovery call
                    booking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
