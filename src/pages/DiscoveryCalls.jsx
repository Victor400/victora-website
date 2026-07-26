import { useEffect, useMemo, useState } from 'react';

import {
  getDiscoveryCalls,
  updateDiscoveryCallStatus,
} from '../services/discoveryCallService';

const DISCOVERY_STATUSES = [
  {
    value: 'scheduled',
    label: 'Scheduled',
  },
  {
    value: 'confirmed',
    label: 'Confirmed',
  },
  {
    value: 'completed',
    label: 'Completed',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
  },
  {
    value: 'no_show',
    label: 'No Show',
  },
];

const statusStyles = {
  scheduled: 'border-blue-200 bg-blue-50 text-blue-700',
  confirmed: 'border-cyan-200 bg-cyan-50 text-cyan-700',
  completed: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  cancelled: 'border-rose-200 bg-rose-50 text-rose-700',
  no_show: 'border-amber-200 bg-amber-50 text-amber-700',
};

function normaliseCollection(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.results)) {
    return data.results;
  }

  if (Array.isArray(data?.bookings)) {
    return data.bookings;
  }

  if (Array.isArray(data?.discovery_calls)) {
    return data.discovery_calls;
  }

  return [];
}

function formatValue(value) {
  if (!value) {
    return 'Not provided';
  }

  return String(value)
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function getBookingStatus(booking) {
  return booking.status || booking.booking_status || 'scheduled';
}

function getBookingName(booking) {
  return (
    booking.name ||
    booking.lead_name ||
    booking.contact_name ||
    booking.full_name ||
    booking.lead?.name ||
    'Discovery prospect'
  );
}

function getBookingEmail(booking) {
  return (
    booking.email ||
    booking.lead_email ||
    booking.contact_email ||
    booking.lead?.email ||
    ''
  );
}

function getBookingCompany(booking) {
  return booking.company || booking.company_name || booking.lead?.company || '';
}

function getLeadId(booking) {
  return (
    booking.lead_id ||
    booking.lead?.id ||
    (typeof booking.lead === 'number' ? booking.lead : null)
  );
}

function getBookingDate(booking) {
  return (
    booking.scheduled_date ||
    booking.booking_date ||
    booking.date ||
    booking.discovery_date ||
    booking.start_time ||
    booking.scheduled_at ||
    null
  );
}

function getBookingTime(booking) {
  return booking.scheduled_time || booking.booking_time || booking.time || '';
}

function formatDate(value) {
  if (!value) {
    return 'Date not set';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function formatTime(booking) {
  const explicitTime = getBookingTime(booking);

  if (explicitTime) {
    return String(explicitTime).slice(0, 5);
  }

  const value = getBookingDate(booking);

  if (!value || !String(value).includes('T')) {
    return '';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function DiscoveryCallCard({ booking, updatingBookingId, onStatusChange }) {
  const status = getBookingStatus(booking);
  const leadId = getLeadId(booking);
  const bookingTime = formatTime(booking);

  return (
    <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold text-slate-950">
            {getBookingName(booking)}
          </h2>

          {getBookingEmail(booking) && (
            <p className="mt-1 truncate text-sm text-slate-500">
              {getBookingEmail(booking)}
            </p>
          )}

          {getBookingCompany(booking) && (
            <p className="mt-1 truncate text-sm font-semibold text-slate-600">
              {getBookingCompany(booking)}
            </p>
          )}
        </div>

        <span
          className={`w-fit shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${
            statusStyles[status] ||
            'border-slate-200 bg-slate-50 text-slate-700'
          }`}
        >
          {formatValue(status)}
        </span>
      </div>

      <div className="mt-5 grid gap-4 border-y border-slate-100 py-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Date
          </p>

          <p className="mt-1 text-sm font-bold text-slate-800">
            {formatDate(getBookingDate(booking))}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Time
          </p>

          <p className="mt-1 text-sm font-bold text-slate-800">
            {bookingTime || 'Time not set'}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {leadId ? (
          <a
            href={`/crm/leads/${leadId}`}
            className="text-sm font-bold text-cyan-700 transition hover:text-cyan-900"
          >
            Open lead
          </a>
        ) : (
          <span className="text-sm font-semibold text-slate-400">
            No linked lead
          </span>
        )}

        <select
          value={status}
          disabled={updatingBookingId === booking.id}
          onChange={(event) => onStatusChange(booking, event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          aria-label={`Update status for ${getBookingName(booking)}`}
        >
          {DISCOVERY_STATUSES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}

export default function DiscoveryCalls() {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [updatingBookingId, setUpdatingBookingId] = useState(null);

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    loadDiscoveryCalls();
  }, []);

  async function loadDiscoveryCalls({ refresh = false } = {}) {
    try {
      if (refresh) {
        setIsRefreshing(true);
      } else {
        setLoading(true);
      }

      setError('');

      const data = await getDiscoveryCalls();

      setBookings(normaliseCollection(data));
    } catch (requestError) {
      setError(requestError.message || 'Unable to load discovery calls.');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }

  async function handleStatusChange(booking, newStatus) {
    const currentStatus = getBookingStatus(booking);

    if (currentStatus === newStatus) {
      return;
    }

    const previousBookings = bookings;

    setUpdatingBookingId(booking.id);
    setError('');
    setSuccessMessage('');

    setBookings((currentBookings) =>
      currentBookings.map((currentBooking) =>
        currentBooking.id === booking.id
          ? {
              ...currentBooking,
              status: newStatus,
              booking_status: newStatus,
            }
          : currentBooking,
      ),
    );

    try {
      const updatedBooking = await updateDiscoveryCallStatus(
        booking.id,
        newStatus,
      );

      setBookings((currentBookings) =>
        currentBookings.map((currentBooking) =>
          currentBooking.id === booking.id
            ? {
                ...currentBooking,
                ...updatedBooking,
              }
            : currentBooking,
        ),
      );

      setSuccessMessage(
        `${getBookingName(booking)} updated to ${formatValue(newStatus)}.`,
      );
    } catch (requestError) {
      setBookings(previousBookings);

      setError(
        requestError.message || 'Unable to update discovery-call status.',
      );
    } finally {
      setUpdatingBookingId(null);
    }
  }

  const filteredBookings = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return bookings.filter((booking) => {
      const statusMatches =
        statusFilter === 'all' || getBookingStatus(booking) === statusFilter;

      if (!statusMatches) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchableValues = [
        getBookingName(booking),
        getBookingEmail(booking),
        getBookingCompany(booking),
        getBookingStatus(booking),
      ];

      return searchableValues.some((value) =>
        String(value || '')
          .toLowerCase()
          .includes(query),
      );
    });
  }, [bookings, searchTerm, statusFilter]);

  const metrics = useMemo(() => {
    return {
      total: bookings.length,
      scheduled: bookings.filter((booking) =>
        ['scheduled', 'confirmed'].includes(getBookingStatus(booking)),
      ).length,
      completed: bookings.filter(
        (booking) => getBookingStatus(booking) === 'completed',
      ).length,
      cancelled: bookings.filter(
        (booking) => getBookingStatus(booking) === 'cancelled',
      ).length,
    };
  }, [bookings]);

  if (loading) {
    return (
      <section className="min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="flex min-h-96 items-center justify-center rounded-3xl border border-slate-200 bg-white">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-cyan-500" />

            <p className="mt-4 font-semibold text-slate-600">
              Loading discovery calls…
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-w-0 max-w-full overflow-hidden p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">
            Client engagement
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Discovery Calls
          </h1>

          <p className="mt-3 max-w-3xl text-slate-600">
            Manage scheduled discovery meetings, update call statuses and open
            the associated lead record.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={() =>
              loadDiscoveryCalls({
                refresh: true,
              })
            }
            disabled={isRefreshing}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isRefreshing ? 'Refreshing…' : 'Refresh'}
          </button>

          <a
            href="/crm/book-discovery-call"
            className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-5 py-3 text-sm font-black text-slate-950 shadow-sm transition hover:bg-cyan-300"
          >
            Schedule Discovery Call
          </a>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm font-semibold text-rose-700"
        >
          {error}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-semibold text-emerald-700"
        >
          {successMessage}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Total Calls',
            value: metrics.total,
          },
          {
            label: 'Upcoming',
            value: metrics.scheduled,
          },
          {
            label: 'Completed',
            value: metrics.completed,
          },
          {
            label: 'Cancelled',
            value: metrics.cancelled,
          },
        ].map((metric) => (
          <article
            key={metric.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-semibold text-slate-500">
              {metric.label}
            </p>

            <p className="mt-2 text-3xl font-black text-slate-950">
              {metric.value}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-950">
              Discovery-call workspace
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredBookings.length} call
              {filteredBookings.length === 1 ? '' : 's'} found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search name, email or company..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 sm:w-72"
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            >
              <option value="all">All statuses</option>

              {DISCOVERY_STATUSES.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filteredBookings.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <h2 className="text-xl font-bold text-slate-900">
            No discovery calls found
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-slate-500">
            Adjust the current filters or schedule a new discovery call.
          </p>

          <a
            href="/crm/book-discovery-call"
            className="mt-6 inline-flex rounded-xl bg-cyan-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-300"
          >
            Schedule Discovery Call
          </a>
        </div>
      ) : (
        <div className="mt-6 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
          {filteredBookings.map((booking) => (
            <DiscoveryCallCard
              key={booking.id}
              booking={booking}
              updatingBookingId={updatingBookingId}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
    </section>
  );
}
