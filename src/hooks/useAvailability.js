import { useEffect, useState } from 'react';
import { getDiscoveryCallAvailability } from '../services/discoveryCallService';

export function useAvailability() {
  const [availableSlots, setAvailableSlots] = useState([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(true);
  const [slotError, setSlotError] = useState('');

  useEffect(() => {
    async function fetchAvailability() {
      try {
        setIsLoadingSlots(true);
        setSlotError('');

        const data = await getDiscoveryCallAvailability();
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

  return {
    availableSlots,
    isLoadingSlots,
    slotError,
  };
}
