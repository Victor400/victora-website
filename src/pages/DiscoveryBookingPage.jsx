import { useEffect, useMemo, useState } from 'react';

import BookingCalendar from '../components/discovery/BookingCalendar';
import BookingConfirmation from '../components/discovery/BookingConfirmation';
import BookingForm from '../components/discovery/BookingForm';
import BookingSummary from '../components/discovery/BookingSummary';
import DiscoveryBookingCard from '../components/discovery/DiscoveryBookingCard';
import TimeSlotPicker from '../components/discovery/TimeSlotPicker';
import { useAvailability } from '../hooks/useAvailability';
import { useBooking } from '../hooks/useBooking';
import { MEETING_TYPES } from '../utils/constants';
import { formatDateForInput } from '../utils/dateUtils';
import { isValidEmail } from '../utils/validation';

const emptyBookingForm = {
  fullName: '',
  email: '',
  company: '',
  phone: '',
  notes: '',
};

function getStoredLead() {
  try {
    const storedLead = localStorage.getItem('victora_lead');

    if (!storedLead) {
      return null;
    }

    const parsedLead = JSON.parse(storedLead);

    if (!parsedLead?.email) {
      return null;
    }

    return parsedLead;
  } catch (error) {
    console.error('Unable to read stored Victora lead:', error);
    return null;
  }
}

export default function DiscoveryBookingPage() {
  const today = formatDateForInput(new Date());

  const { availableSlots, isLoadingSlots, slotError } = useAvailability();

  const { submitBooking, isSubmitting, bookingSuccess, bookingError } =
    useBooking();

  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedMeetingType, setSelectedMeetingType] = useState('google_meet');
  const [dateWarning, setDateWarning] = useState('');

  const [storedLead, setStoredLead] = useState(null);
  const [isEditingContact, setIsEditingContact] = useState(true);

  const [bookingForm, setBookingForm] = useState(emptyBookingForm);

  useEffect(() => {
    const savedLead = getStoredLead();

    if (!savedLead) {
      setIsEditingContact(true);
      return;
    }

    setStoredLead(savedLead);

    setBookingForm((currentForm) => ({
      ...currentForm,
      fullName: savedLead.name || '',
      email: savedLead.email || '',
      company: savedLead.company || '',
    }));

    setIsEditingContact(false);
  }, []);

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

  function saveCurrentLeadDetails() {
    const leadDetails = {
      id: storedLead?.id || null,
      name: bookingForm.fullName.trim(),
      email: bookingForm.email.trim().toLowerCase(),
      company: bookingForm.company.trim(),
    };

    localStorage.setItem('victora_lead', JSON.stringify(leadDetails));

    setStoredLead(leadDetails);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isFormValid || isSubmitting) {
      return;
    }

    const payload = {
      name: bookingForm.fullName.trim(),
      email: bookingForm.email.trim().toLowerCase(),
      company: bookingForm.company.trim(),
      phone: bookingForm.phone.trim(),
      scheduled_at: selectedSlot,
      duration_minutes: 30,
      meeting_type: selectedMeetingType,
      status: 'scheduled',
      notes: bookingForm.notes.trim(),
      timezone: 'Europe/London',
    };

    try {
      await submitBooking(payload);

      saveCurrentLeadDetails();
      setIsEditingContact(false);
    } catch (error) {
      console.error('Discovery booking failed:', error);
    }
  }

  function handleBookAnother() {
    setSelectedSlot('');
    setDateWarning('');

    setBookingForm((currentForm) => ({
      ...currentForm,
      phone: '',
      notes: '',
    }));

    setIsEditingContact(!storedLead);
  }

  function handleEditContact() {
    setIsEditingContact(true);
  }

  function handleCancelContactEdit() {
    if (!storedLead) {
      return;
    }

    setBookingForm((currentForm) => ({
      ...currentForm,
      fullName: storedLead.name || '',
      email: storedLead.email || '',
      company: storedLead.company || '',
    }));

    setIsEditingContact(false);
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

            {storedLead && (
              <div className="mt-6 rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-200">
                  Technology Review Found
                </p>

                <p className="mt-2 text-sm leading-6 text-emerald-50">
                  Your contact details have been carried forward, so you only
                  need to choose your preferred meeting and time.
                </p>
              </div>
            )}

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
                  dateWarning={dateWarning}
                  setDateWarning={setDateWarning}
                />

                <TimeSlotPicker
                  slotsForSelectedDate={slotsForSelectedDate}
                  selectedSlot={selectedSlot}
                  setSelectedSlot={setSelectedSlot}
                  isLoadingSlots={isLoadingSlots}
                  slotError={slotError}
                />
              </div>

              <div className="mt-8 rounded-2xl border border-cyan-400/30 bg-cyan-500/15 p-4 shadow-lg shadow-cyan-900/20 sm:p-6">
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

                    {storedLead && !isEditingContact ? (
                      <form onSubmit={handleSubmit} className="mt-6">
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 sm:p-5">
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">
                                Booking For
                              </p>

                              <h3 className="mt-2 text-lg font-bold text-white">
                                {bookingForm.fullName}
                              </h3>

                              <p className="mt-1 break-all text-sm text-slate-200">
                                {bookingForm.email}
                              </p>

                              {bookingForm.company && (
                                <p className="mt-1 text-sm text-slate-300">
                                  {bookingForm.company}
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={handleEditContact}
                              className="inline-flex w-fit rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                            >
                              Edit details
                            </button>
                          </div>
                        </div>

                        <div className="mt-5">
                          <label
                            htmlFor="booking-notes"
                            className="block text-sm font-semibold text-white"
                          >
                            Additional project notes
                            <span className="ml-1 font-normal text-slate-300">
                              (optional)
                            </span>
                          </label>

                          <textarea
                            id="booking-notes"
                            rows={4}
                            value={bookingForm.notes}
                            onChange={(event) =>
                              handleFormChange('notes', event.target.value)
                            }
                            placeholder="Anything useful for us to know before the call..."
                            className="mt-2 w-full resize-none rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                          />
                        </div>

                        {bookingError && (
                          <div className="mt-5 rounded-xl border border-red-300/30 bg-red-400/10 p-4 text-sm text-red-100">
                            {bookingError}
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={!isFormValid || isSubmitting}
                          className={`mt-5 w-full rounded-xl px-5 py-3 text-sm font-bold transition ${
                            isFormValid && !isSubmitting
                              ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                              : 'cursor-not-allowed bg-white/10 text-slate-400'
                          }`}
                        >
                          {isSubmitting
                            ? 'Booking your call...'
                            : 'Confirm Discovery Call'}
                        </button>
                      </form>
                    ) : (
                      <div className="mt-6">
                        {storedLead && (
                          <div className="mb-4 flex items-center justify-between gap-4">
                            <p className="text-sm font-semibold text-white">
                              Update your contact details
                            </p>

                            <button
                              type="button"
                              onClick={handleCancelContactEdit}
                              className="text-sm font-semibold text-cyan-200 transition hover:text-white"
                            >
                              Cancel
                            </button>
                          </div>
                        )}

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
                      </div>
                    )}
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
