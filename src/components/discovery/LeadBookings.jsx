import { useEffect, useState } from 'react';

import {
  convertDiscoveryCallToOpportunity,
  getLeadDiscoveryCalls,
  updateDiscoveryCallStatus,
} from '../../services/discoveryCallService';
import DiscoveryCallManagement from '../crm/DiscoveryCallManagement';

const INITIAL_VISIBLE_BOOKINGS = 3;
const LOAD_MORE_AMOUNT = 3;

const bookingStatuses = [
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'no_show', label: 'No Show' },
];

function formatMeetingType(type) {
  const labels = {
    google_meet: 'Google Meet',
    microsoft_teams: 'Microsoft Teams',
    zoom: 'Zoom',
    phone: 'Phone Call',
  };

  return labels[type] || type;
}

function formatValue(value) {
  if (!value) {
    return 'Not recorded';
  }

  return value
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function getStatusClass(status) {
  const classes = {
    scheduled: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    completed: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    cancelled: 'border-red-200 bg-red-50 text-red-700',
    no_show: 'border-amber-200 bg-amber-50 text-amber-700',
  };

  return classes[status] || 'border-slate-200 bg-slate-100 text-slate-700';
}

function getOutcomeClass(outcome) {
  const classes = {
    qualified: 'bg-emerald-50 text-emerald-700',
    needs_proposal: 'bg-indigo-50 text-indigo-700',
    follow_up: 'bg-amber-50 text-amber-700',
    not_qualified: 'bg-red-50 text-red-700',
    no_show: 'bg-slate-100 text-slate-700',
  };

  return classes[outcome] || 'bg-slate-100 text-slate-600';
}

function getDefaultCloseDate() {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().split('T')[0];
}

function createInitialConversionForm(booking) {
  return {
    name: `${booking.lead_name || 'Lead'} Opportunity`,
    estimated_value: '',
    probability: '50',
    expected_close_date: getDefaultCloseDate(),
    description:
      booking.summary ||
      booking.follow_up_notes ||
      'Opportunity created from a completed discovery call.',
  };
}

export default function LeadBookings({ leadId }) {
  const [bookings, setBookings] = useState([]);
  const [statusDrafts, setStatusDrafts] = useState({});
  const [expandedBookingId, setExpandedBookingId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_BOOKINGS);
  const [updatingBookingId, setUpdatingBookingId] = useState(null);
  const [conversionBookingId, setConversionBookingId] = useState(null);
  const [conversionForms, setConversionForms] = useState({});
  const [convertingBookingId, setConvertingBookingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  async function fetchBookings(showLoader = true) {
    try {
      if (showLoader) {
        setIsLoading(true);
      }

      setError('');

      const data = await getLeadDiscoveryCalls(leadId);
      const loadedBookings = data.bookings || [];

      setBookings(loadedBookings);

      const initialDrafts = loadedBookings.reduce((drafts, booking) => {
        drafts[booking.id] = booking.status;
        return drafts;
      }, {});

      setStatusDrafts(initialDrafts);
    } catch (requestError) {
      setError(
        requestError.message || 'Unable to load discovery call history.',
      );
    } finally {
      if (showLoader) {
        setIsLoading(false);
      }
    }
  }

  useEffect(() => {
    if (leadId) {
      fetchBookings();
    }
  }, [leadId]);

  useEffect(() => {
    if (!conversionBookingId) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;

    function handleKeyDown(event) {
      if (event.key === 'Escape' && !convertingBookingId) {
        closeConversionForm();
      }
    }

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [conversionBookingId, convertingBookingId]);

  async function handleStatusUpdate(bookingId) {
    const selectedStatus = statusDrafts[bookingId];

    if (!selectedStatus) {
      return;
    }

    try {
      setUpdatingBookingId(bookingId);
      setError('');
      setSuccessMessage('');

      const response = await updateDiscoveryCallStatus(
        bookingId,
        selectedStatus,
      );

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking.id === bookingId ? response.booking : booking,
        ),
      );

      setStatusDrafts((currentDrafts) => ({
        ...currentDrafts,
        [bookingId]: response.booking.status,
      }));

      setSuccessMessage('Booking status updated successfully.');
    } catch (requestError) {
      setError(requestError.message || 'Unable to update booking status.');
    } finally {
      setUpdatingBookingId(null);
    }
  }

  function handleBookingUpdated(updatedBooking) {
    setBookings((currentBookings) =>
      currentBookings.map((booking) =>
        booking.id === updatedBooking.id ? updatedBooking : booking,
      ),
    );

    setStatusDrafts((currentDrafts) => ({
      ...currentDrafts,
      [updatedBooking.id]: updatedBooking.status,
    }));

    setSuccessMessage('Discovery call details updated successfully.');
  }

  function toggleBooking(bookingId) {
    setExpandedBookingId((currentId) =>
      currentId === bookingId ? null : bookingId,
    );

    setSuccessMessage('');
    setError('');
  }

  function openConversionForm(booking) {
    setConversionBookingId(booking.id);
    setConversionForms((currentForms) => ({
      ...currentForms,
      [booking.id]:
        currentForms[booking.id] || createInitialConversionForm(booking),
    }));
    setError('');
    setSuccessMessage('');
  }

  function closeConversionForm() {
    setConversionBookingId(null);
  }

  function updateConversionField(bookingId, field, value) {
    setConversionForms((currentForms) => ({
      ...currentForms,
      [bookingId]: {
        ...currentForms[bookingId],
        [field]: value,
      },
    }));
  }

  async function handleConvertToOpportunity(booking) {
    const form = conversionForms[booking.id];

    if (!form?.name.trim()) {
      setError('Opportunity name is required.');
      return;
    }

    if (!form.estimated_value || Number(form.estimated_value) <= 0) {
      setError('Enter an estimated opportunity value greater than zero.');
      return;
    }

    const probability = Number(form.probability);

    if (Number.isNaN(probability) || probability < 0 || probability > 100) {
      setError('Probability must be between 0 and 100.');
      return;
    }

    try {
      setConvertingBookingId(booking.id);
      setError('');
      setSuccessMessage('');

      const data = await convertDiscoveryCallToOpportunity(booking.id, {
        name: form.name,
        estimated_value: form.estimated_value,
        probability,
        expected_close_date: form.expected_close_date || null,
        description: form.description.trim(),
      });

      setBookings((currentBookings) =>
        currentBookings.map((currentBooking) =>
          currentBooking.id === booking.id ? data.booking : currentBooking,
        ),
      );

      setConversionBookingId(null);
      setSuccessMessage(
        `Opportunity "${data.opportunity.name}" created successfully.`,
      );
    } catch (conversionError) {
      setError(
        conversionError.message ||
          'Unable to convert discovery call to an opportunity.',
      );
    } finally {
      setConvertingBookingId(null);
    }
  }

  const visibleBookings = bookings.slice(0, visibleCount);
  const hasMoreBookings = visibleCount < bookings.length;

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
            Discovery Calls
          </p>

          <h2 className="mt-2 text-lg font-bold text-slate-950">
            Booking History
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Review recent bookings and expand a call only when management action
            is required.
          </p>
        </div>

        {!isLoading && (
          <span className="inline-flex w-fit rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-800">
            {bookings.length} booking{bookings.length === 1 ? '' : 's'}
          </span>
        )}
      </div>

      {successMessage && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {successMessage}
        </div>
      )}

      {isLoading && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
          Loading discovery call history...
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          {error}
        </div>
      )}

      {!isLoading && !error && bookings.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">
          No discovery calls have been booked for this lead yet.
        </div>
      )}

      {!isLoading && !error && bookings.length > 0 && (
        <>
          <div className="mt-6 space-y-3">
            {visibleBookings.map((booking) => {
              const selectedStatus = statusDrafts[booking.id] || booking.status;
              const hasChanged = selectedStatus !== booking.status;
              const isUpdating = updatingBookingId === booking.id;
              const isExpanded = expandedBookingId === booking.id;
              const isConversionOpen = conversionBookingId === booking.id;
              const isConverting = convertingBookingId === booking.id;
              const conversionForm =
                conversionForms[booking.id] ||
                createInitialConversionForm(booking);
              const canConvert =
                booking.status === 'completed' &&
                !booking.converted_to_opportunity;

              return (
                <article
                  key={booking.id}
                  className={`rounded-2xl border transition ${
                    isExpanded
                      ? 'border-cyan-300 bg-cyan-50/40 shadow-sm'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="p-4 sm:p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-slate-950">
                            {booking.formatted_scheduled_at}
                          </h3>

                          <span
                            className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold ${getStatusClass(
                              booking.status,
                            )}`}
                          >
                            {formatValue(booking.status)}
                          </span>

                          {booking.call_outcome && (
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${getOutcomeClass(
                                booking.call_outcome,
                              )}`}
                            >
                              Outcome: {formatValue(booking.call_outcome)}
                            </span>
                          )}

                          {booking.converted_to_opportunity && (
                            <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-semibold text-indigo-700">
                              Opportunity Created
                            </span>
                          )}
                        </div>

                        <p className="mt-2 text-sm text-slate-600">
                          {formatMeetingType(booking.meeting_type)} •{' '}
                          {booking.duration_minutes} minutes
                        </p>

                        {!isExpanded && booking.summary && (
                          <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-6 text-slate-600">
                            {booking.summary}
                          </p>
                        )}

                        {!isExpanded && booking.next_stage && (
                          <p className="mt-2 text-xs font-medium text-slate-500">
                            Next stage: {formatValue(booking.next_stage)}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleBooking(booking.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800 lg:w-auto"
                      >
                        {isExpanded ? 'Hide details' : 'Manage booking'}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="border-t border-slate-200 bg-white p-4 sm:p-5">
                      <div className="grid gap-4 lg:grid-cols-[1fr_16rem]">
                        <div className="space-y-4">
                          {booking.notes && (
                            <div className="rounded-xl bg-slate-50 p-4">
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Booking Notes
                              </p>

                              <p className="mt-2 text-sm leading-6 text-slate-700">
                                {booking.notes}
                              </p>
                            </div>
                          )}

                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl bg-slate-50 p-4">
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Outcome
                              </p>

                              <p className="mt-2 text-sm font-medium text-slate-900">
                                {formatValue(booking.call_outcome)}
                              </p>
                            </div>

                            <div className="rounded-xl bg-slate-50 p-4">
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Next Stage
                              </p>

                              <p className="mt-2 text-sm font-medium text-slate-900">
                                {formatValue(booking.next_stage)}
                              </p>
                            </div>

                            <div className="rounded-xl bg-slate-50 p-4">
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Follow-up
                              </p>

                              <p className="mt-2 text-sm font-medium text-slate-900">
                                {booking.follow_up_required ? 'Required' : 'No'}
                              </p>
                            </div>

                            <div className="rounded-xl bg-slate-50 p-4">
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Follow-up Date
                              </p>

                              <p className="mt-2 text-sm font-medium text-slate-900">
                                {booking.follow_up_date || 'Not scheduled'}
                              </p>
                            </div>
                          </div>

                          {booking.summary && (
                            <div className="rounded-xl bg-slate-50 p-4">
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Call Summary
                              </p>

                              <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">
                                {booking.summary}
                              </p>
                            </div>
                          )}

                          {booking.follow_up_notes && (
                            <div className="rounded-xl bg-slate-50 p-4">
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Follow-up Notes
                              </p>

                              <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">
                                {booking.follow_up_notes}
                              </p>
                            </div>
                          )}

                          {booking.meeting_link && (
                            <a
                              href={booking.meeting_link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex text-sm font-semibold text-cyan-700 transition hover:text-cyan-900"
                            >
                              Open meeting link →
                            </a>
                          )}
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Booking Status
                          </p>

                          <span
                            className={`mt-3 inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold ${getStatusClass(
                              booking.status,
                            )}`}
                          >
                            Current: {formatValue(booking.status)}
                          </span>

                          <select
                            value={selectedStatus}
                            onChange={(event) =>
                              setStatusDrafts((currentDrafts) => ({
                                ...currentDrafts,
                                [booking.id]: event.target.value,
                              }))
                            }
                            className="mt-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                          >
                            {bookingStatuses.map((status) => (
                              <option key={status.value} value={status.value}>
                                {status.label}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            disabled={!hasChanged || isUpdating}
                            onClick={() => handleStatusUpdate(booking.id)}
                            className={`mt-3 w-full rounded-xl px-4 py-3 text-sm font-semibold transition ${
                              hasChanged && !isUpdating
                                ? 'bg-slate-950 text-white hover:bg-slate-800'
                                : 'cursor-not-allowed bg-slate-200 text-slate-500'
                            }`}
                          >
                            {isUpdating ? 'Updating...' : 'Update Status'}
                          </button>
                        </div>

                        {canConvert && (
                          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
                            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                              Sales Pipeline
                            </p>

                            <p className="mt-2 text-sm font-semibold text-slate-950">
                              Convert completed discovery call
                            </p>

                            <p className="mt-1 text-xs leading-5 text-slate-600">
                              Create a qualified opportunity and add it to the
                              sales pipeline.
                            </p>

                            <button
                              type="button"
                              onClick={() => openConversionForm(booking)}
                              className="mt-4 w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
                            >
                              Create Opportunity
                            </button>
                          </div>
                        )}

                        {booking.converted_to_opportunity && (
                          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                              Conversion Complete
                            </p>

                            <p className="mt-2 text-sm font-semibold text-slate-950">
                              Opportunity #{booking.opportunity}
                            </p>
                          </div>
                        )}
                      </div>

                      <DiscoveryCallManagement
                        booking={booking}
                        onUpdated={handleBookingUpdated}
                      />

                      {isConversionOpen && canConvert && (
                        <div
                          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                          role="dialog"
                          aria-modal="true"
                          aria-labelledby={`opportunity-modal-title-${booking.id}`}
                          onMouseDown={(event) => {
                            if (
                              event.target === event.currentTarget &&
                              !isConverting
                            ) {
                              closeConversionForm();
                            }
                          }}
                        >
                          <div
                            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
                            onMouseDown={(event) => event.stopPropagation()}
                          >
                            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-7">
                              <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
                                  Sales Pipeline
                                </p>
                                <h3
                                  id={`opportunity-modal-title-${booking.id}`}
                                  className="mt-1 text-xl font-bold text-slate-950"
                                >
                                  Create Opportunity
                                </h3>
                                <p className="mt-1 text-sm text-slate-500">
                                  Convert this completed discovery call into a
                                  tracked sales opportunity.
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={closeConversionForm}
                                disabled={isConverting}
                                aria-label="Close opportunity form"
                                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                ×
                              </button>
                            </div>

                            <div className="px-5 py-6 sm:px-7">
                              <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
                                <div>
                                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    Lead
                                  </p>
                                  <p className="mt-1 text-sm font-semibold text-slate-950">
                                    {booking.lead_name || 'Current lead'}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    Discovery Date
                                  </p>
                                  <p className="mt-1 text-sm font-semibold text-slate-950">
                                    {booking.formatted_scheduled_at}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                    Outcome
                                  </p>
                                  <p className="mt-1 text-sm font-semibold text-slate-950">
                                    {formatValue(booking.call_outcome)}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                                <label className="sm:col-span-2">
                                  <span className="text-sm font-semibold text-slate-700">
                                    Opportunity name
                                  </span>
                                  <input
                                    type="text"
                                    autoFocus
                                    value={conversionForm.name}
                                    onChange={(event) =>
                                      updateConversionField(
                                        booking.id,
                                        'name',
                                        event.target.value,
                                      )
                                    }
                                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                                  />
                                </label>

                                <label>
                                  <span className="text-sm font-semibold text-slate-700">
                                    Estimated value (£)
                                  </span>
                                  <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={conversionForm.estimated_value}
                                    onChange={(event) =>
                                      updateConversionField(
                                        booking.id,
                                        'estimated_value',
                                        event.target.value,
                                      )
                                    }
                                    placeholder="10000"
                                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                                  />
                                </label>

                                <label>
                                  <span className="text-sm font-semibold text-slate-700">
                                    Probability (%)
                                  </span>
                                  <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={conversionForm.probability}
                                    onChange={(event) =>
                                      updateConversionField(
                                        booking.id,
                                        'probability',
                                        event.target.value,
                                      )
                                    }
                                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                                  />
                                </label>

                                <label>
                                  <span className="text-sm font-semibold text-slate-700">
                                    Expected close date
                                  </span>
                                  <input
                                    type="date"
                                    value={conversionForm.expected_close_date}
                                    onChange={(event) =>
                                      updateConversionField(
                                        booking.id,
                                        'expected_close_date',
                                        event.target.value,
                                      )
                                    }
                                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                                  />
                                </label>

                                <label className="sm:col-span-2">
                                  <span className="text-sm font-semibold text-slate-700">
                                    Description
                                  </span>
                                  <textarea
                                    rows="4"
                                    value={conversionForm.description}
                                    onChange={(event) =>
                                      updateConversionField(
                                        booking.id,
                                        'description',
                                        event.target.value,
                                      )
                                    }
                                    className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                                  />
                                </label>
                              </div>
                            </div>

                            <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                              <button
                                type="button"
                                onClick={closeConversionForm}
                                disabled={isConverting}
                                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                Cancel
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleConvertToOpportunity(booking)
                                }
                                disabled={isConverting}
                                className={`rounded-xl px-5 py-3 text-sm font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 ${
                                  isConverting
                                    ? 'cursor-wait bg-slate-500'
                                    : 'bg-slate-950 hover:bg-slate-800'
                                }`}
                              >
                                {isConverting
                                  ? 'Creating Opportunity...'
                                  : 'Create Opportunity'}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Showing {visibleBookings.length} of {bookings.length} bookings
            </p>

            {hasMoreBookings && (
              <button
                type="button"
                onClick={() =>
                  setVisibleCount(
                    (currentCount) => currentCount + LOAD_MORE_AMOUNT,
                  )
                }
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Load More Bookings
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
