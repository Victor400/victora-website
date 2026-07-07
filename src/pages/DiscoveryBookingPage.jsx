import { useMemo, useState } from 'react';

import BookingCalendar from '../components/discovery/BookingCalendar';
import BookingForm from '../components/discovery/BookingForm';
import BookingSummary from '../components/discovery/BookingSummary';
import DiscoveryBookingCard from '../components/discovery/DiscoveryBookingCard';
import TimeSlotPicker from '../components/discovery/TimeSlotPicker';
import { useAvailability } from '../hooks/useAvailability';
import { useBooking } from '../hooks/useBooking';
import { MEETING_TYPES } from '../utils/constants';
import { formatDateForInput } from '../utils/dateUtils';
import { isValidEmail } from '../utils/validation';
import BookingConfirmation from '../components/discovery/BookingConfirmation';

export default function DiscoveryBookingPage() {
  const today = formatDateForInput(new Date());

  const { availableSlots, isLoadingSlots, slotError } = useAvailability();

  const { submitBooking, isSubmitting, bookingSuccess, bookingError } =
    useBooking();

  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedMeetingType, setSelectedMeetingType] = useState('google_meet');
  const [dateWarning, setDateWarning] = useState('');

  const [bookingForm, setBookingForm] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    notes: '',
  });

  const slotsForSelectedDate = useMemo(() => {
    return availableSlots.filter((slot) => slot.startsWith(selectedDate));
  }, [availableSlots, selectedDate]);

  const selectedMeeting =
    MEETING_TYPES.find((meeting) => meeting.value === selectedMeetingType) ||
    MEETING_TYPES[0];

  const isFormValid =
    bookingForm.fullName.trim().length > 1 &&
    isValidEmail(bookingForm.email) &&
    bookingForm.company.trim().length > 1 &&
    Boolean(selectedSlot);

  function handleFormChange(field, value) {
    setBookingForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isFormValid) return;

    const payload = {
      lead: 1, // temporary until lead linking is made dynamic
      scheduled_at: selectedSlot,
      duration_minutes: 30,
      meeting_type: selectedMeetingType,
      status: 'scheduled',
      notes: bookingForm.notes,
      timezone: 'Europe/London',
    };

    try {
      await submitBooking(payload);
    } catch (error) {
      console.error(error);
    }
  }
  function handleBookAnother() {
    setSelectedSlot('');
    setDateWarning('');
    setBookingForm({
      fullName: '',
      email: '',
      company: '',
      phone: '',
      notes: '',
    });

    window.location.reload();
  }
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 px-3 py-10 sm:px-4 md:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl overflow-hidden">
        <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:mb-8 sm:p-5 lg:mb-10 lg:rounded-[2rem] lg:p-6">
          <div className="grid gap-4 sm:grid-cols-4">
            {['Meeting', 'Date', 'Details', 'Confirm'].map((step, index) => {
              const isActive = bookingSuccess ? index < 4 : index < 3;

              return (
                <div key={step} className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                      isActive
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {index + 1}
                  </div>

                  <p
                    className={`text-sm font-semibold ${
                      isActive ? 'text-white' : 'text-slate-400'
                    }`}
                  >
                    {step}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-10 xl:grid-cols-[0.85fr_1.15fr] xl:items-start">
          <div>
            <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-cyan-200">
              Discovery Call
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:mt-6 lg:text-5xl">
              Schedule a Discovery Call
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Book a free discovery call with Victora Technology to discuss your
              software, QA, DevOps, automation, or digital transformation needs.
            </p>

            <DiscoveryBookingCard
              selectedMeetingType={selectedMeetingType}
              setSelectedMeetingType={setSelectedMeetingType}
            />
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-4 shadow-2xl shadow-cyan-900/30 backdrop-blur-xl sm:p-5 md:p-6 lg:rounded-[2rem] lg:p-8">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />

            <div className="relative z-10">
              <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
                  Step 2
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white">
                  Choose Date & Time
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Select an available working day and choose one of the open
                  meeting times.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
                <BookingCalendar
                  availableSlots={availableSlots}
                  selectedDate={selectedDate}
                  setSelectedDate={setSelectedDate}
                  setSelectedSlot={setSelectedSlot}
                />

                <TimeSlotPicker
                  slotsForSelectedDate={slotsForSelectedDate}
                  selectedSlot={selectedSlot}
                  setSelectedSlot={setSelectedSlot}
                  isLoadingSlots={isLoadingSlots}
                  slotError={slotError}
                />
              </div>

              <div className="mt-8 rounded-2xl border border-cyan-400/30 bg-cyan-500/15 p-6 shadow-lg shadow-cyan-900/20">
                {bookingSuccess ? (
                  <BookingConfirmation
                    selectedMeeting={selectedMeeting}
                    selectedSlot={selectedSlot}
                    bookingForm={bookingForm}
                    onBookAnother={handleBookAnother}
                  />
                ) : (
                  <>
                    <BookingSummary
                      selectedMeeting={selectedMeeting}
                      selectedSlot={selectedSlot}
                    />

                    <BookingForm
                      bookingForm={bookingForm}
                      handleFormChange={handleFormChange}
                      handleSubmit={handleSubmit}
                      isFormValid={isFormValid}
                      selectedSlot={selectedSlot}
                      isSubmitting={isSubmitting}
                      bookingSuccess={bookingSuccess}
                      bookingError={bookingError}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
