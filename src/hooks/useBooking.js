import { useState } from 'react';

import { createDiscoveryCall } from '../services/discoveryCallService';

export function useBooking() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState('');

  async function submitBooking(payload) {
    try {
      setIsSubmitting(true);
      setBookingError('');
      setBookingSuccess(false);

      const booking = await createDiscoveryCall(payload);

      setBookingSuccess(true);

      return booking;
    } catch (error) {
      setBookingError(error.message);
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    submitBooking,
    isSubmitting,
    bookingSuccess,
    bookingError,
  };
}
