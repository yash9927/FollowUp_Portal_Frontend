import { useState, useEffect } from 'react';
import {
  fetchCustomerStatuses,
  fetchServices,
  fetchFollowupTypes,
  fetchFollowupPriorities,
} from '../api/metaApi';

// Global cache variables
let cachedMeta = null;
let isFetchingMeta = false;
let listeners = []; // Track components waiting for data

export function useMetaOptions() {
  const [statuses, setStatuses] = useState(cachedMeta?.statuses || []);
  const [services, setServices] = useState(cachedMeta?.services || []);
  const [followupTypes, setFollowupTypes] = useState(cachedMeta?.followupTypes || []);
  const [priorities, setPriorities] = useState(cachedMeta?.priorities || []);
  const [loading, setLoading] = useState(!cachedMeta);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If data is already cached, just ensure local state is set and exit
    if (cachedMeta) {
      setStatuses(cachedMeta.statuses);
      setServices(cachedMeta.services);
      setFollowupTypes(cachedMeta.followupTypes);
      setPriorities(cachedMeta.priorities);
      setLoading(false);
      return;
    }

    // Add this component's setter to listeners to update when fetch completes
    const updateState = (data) => {
      setStatuses(data.statuses);
      setServices(data.services);
      setFollowupTypes(data.followupTypes);
      setPriorities(data.priorities);
      setLoading(false);
    };
    listeners.push(updateState);

    // If a fetch is already in progress, just wait for it
    if (isFetchingMeta) return;

    // Otherwise, start the fetch
    (async () => {
      isFetchingMeta = true;
      try {
        const [s, sv, t, p] = await Promise.all([
          fetchCustomerStatuses(),
          fetchServices(),
          fetchFollowupTypes(),
          fetchFollowupPriorities(),
        ]);

        cachedMeta = {
          statuses: s,
          services: sv,
          followupTypes: t,
          priorities: p,
        };

        // Notify all components that were waiting
        listeners.forEach(listener => listener(cachedMeta));
        listeners = []; 
      } catch (e) {
        setError(e);
        setLoading(false);
      } finally {
        isFetchingMeta = false;
      }
    })();

    return () => {
      listeners = listeners.filter(l => l !== updateState);
    };
  }, []);

  return { statuses, services, followupTypes, priorities, loading, error };
}