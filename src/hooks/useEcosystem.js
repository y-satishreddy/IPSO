import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_ECOSYSTEM_DATA } from '../data/ecosystemFallback.js';
import { fetchEcosystem } from '../services/ecosystemService.js';
import { useApiData } from './useApiData.js';

export function useEcosystem() {
  const { data, isLoading, error } = useApiData(
    API_CONFIG.ecosystemUrl,
    fetchEcosystem,
    DEFAULT_ECOSYSTEM_DATA
  );

  return { ecosystemData: data, isLoading, error };
}
