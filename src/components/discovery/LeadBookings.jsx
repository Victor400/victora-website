import { useEffect, useState } from 'react';

import {
  getLeadDiscoveryCalls,
  updateDiscoveryCallStatus,
} from '../../services/discoveryCallService';
import DiscoveryCallManagement from '../crm/DiscoveryCallManagement';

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

function getStatusClass(status) {
  const classes = {
    scheduled: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    completed: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    cancelled: 'border-red-200 bg-red-50 text-red-700',
    no_show: 'border-amber-200 bg-amber-50 text-amber-700',
  };

  return classes[status] || 'border-slate-200 bg-slate-100 text-slate-700';
}

export default function LeadBookings({ leadId }) {
  const [bookings, setBookings] = useState([]);
  const [statusDrafts, setStatusDrafts] = useState({});
  const [updatingBookingId, setUpdatingBookingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  async function fetchBookings() {
    try {
      setIsLoading(true);
      setError('');

      const data = await getLeadDiscoveryCalls(leadId);
      const loadedBookings = data.bookings || [];

      setBookings(loadedBookings);

      const initialDrafts = loadedBookings.reduce((drafts, booking) => {
        drafts[booking.id] = booking.status;
        return drafts;
      }, {});

      setStatusDrafts(initialDrafts);
    } catch {
      setError('Unable to load discovery call history.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (leadId) {
      fetchBookings();
    }
  }, [leadId]);

  async function handleStatusUpdate(bookingId) {
    const selectedStatus = statusDrafts[bookingId];

    if (!selectedStatus) return;

    try {
      setUpdatingBookingId(bookingId);
      setError('');
      setSuccessMessage('');

      await updateDiscoveryCallStatus(bookingId, selectedStatus);

      setSuccessMessage('Booking status updated successfully.');
      await fetchBookings();
    } catch {
      setError('Unable to update booking status.');
    } finally {
      setUpdatingBookingId(null);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
            Discovery Calls
          </p>

          <h2 className="mt-2 text-lg font-bold text-slate-950">
            Booking History
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Discovery calls linked to this lead.
          </p>
        </div>

        {!isLoading && (
          <span className="inline-flex rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-800">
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

      {!isLoading && bookings.length > 0 && (
        <div className="mt-6 space-y-4">
          {bookings.map((booking) => {
            const selectedStatus = statusDrafts[booking.id] || booking.status;
            const hasChanged = selectedStatus !== booking.status;
            const isUpdating = updatingBookingId === booking.id;

            return (
              <article
                key={booking.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-950">
                      {booking.formatted_scheduled_at}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600">
                      {formatMeetingType(booking.meeting_type)} •{' '}
                      {booking.duration_minutes} minutes
                    </p>

                    {booking.notes && (
                      <p className="mt-3 rounded-xl bg-white p-4 text-sm leading-6 text-slate-700">
                        {booking.notes}
                      </p>
                    )}

                    {booking.meeting_link && (
                      <a
                        href={booking.meeting_link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex text-sm font-semibold text-cyan-700 hover:text-cyan-800"
                      >
                        Open meeting link →
                      </a>
                    )}
                  </div>

                  <div className="flex w-full flex-col gap-3 lg:w-64">
                    <span
                      className={`inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold capitalize ${getStatusClass(
                        booking.status,
                      )}`}
                    >
                      Current: {booking.status.replace('_', ' ')}
                    </span>

                    <select
                      value={selectedStatus}
                      onChange={(event) =>
                        setStatusDrafts((currentDrafts) => ({
                          ...currentDrafts,
                          [booking.id]: event.target.value,
                        }))
                      }
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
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
                      className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        hasChanged && !isUpdating
                          ? 'bg-slate-950 text-white hover:bg-slate-800'
                          : 'cursor-not-allowed bg-slate-200 text-slate-500'
                      }`}
                    >
                      {isUpdating ? 'Updating...' : 'Update Status'}
                    </button>
                  </div>
                </div>

                <DiscoveryCallManagement
                  booking={booking}
                  onUpdated={(updatedBooking) => {
                    setBookings((currentBookings) =>
                      currentBookings.map((item) =>
                        item.id === updatedBooking.id ? updatedBooking : item,
                      ),
                    );
                  }}
                />
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
