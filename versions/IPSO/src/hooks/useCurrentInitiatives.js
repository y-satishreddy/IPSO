import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_CURRENT_INITIATIVES_DATA } from '../data/initiativesFallback.js';
import { fetchCurrentInitiatives } from '../services/initiativesService.js';
import { useApiData } from './useApiData.js';

export function useCurrentInitiatives() {
  const { data, isLoading, error } = useApiData(
    API_CONFIG.currentInitiativesUrl,
    fetchCurrentInitiatives,
    DEFAULT_CURRENT_INITIATIVES_DATA
  );

  return { sectionData: data, isLoading, error };
}
