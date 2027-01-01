import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_LATEST_UPDATES_DATA } from '../data/updatesFallback.js';
import { fetchLatestUpdates } from '../services/updatesService.js';
import { useApiData } from './useApiData.js';

export function useLatestUpdates() {
  const { data, isLoading, error } = useApiData(
    API_CONFIG.latestUpdatesUrl,
    fetchLatestUpdates,
    DEFAULT_LATEST_UPDATES_DATA
  );

  return { updatesData: data, isLoading, error };
}
