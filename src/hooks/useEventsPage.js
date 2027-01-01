import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_EVENTS_PAGE_DATA } from '../data/eventsFallback.js';
import { fetchEventsPage } from '../services/eventsService.js';
import { useApiData } from './useApiData.js';

/**
 * Loads the complete Events page payload from a single backend API call,
 * returning structured sections (banner, schedule, events, enquiries).
 */
export function useEventsPage() {
  const { data, isLoading, error } = useApiData(
    API_CONFIG.eventsPageUrl,
    fetchEventsPage,
    DEFAULT_EVENTS_PAGE_DATA
  );

  return { eventsData: data, isLoading, error };
}
