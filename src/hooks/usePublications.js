import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_PUBLICATIONS_DATA } from '../data/publicationsFallback.js';
import { fetchPublications } from '../services/publicationsService.js';
import { useApiData } from './useApiData.js';

export function usePublications() {
  const { data, isLoading, error } = useApiData(
    API_CONFIG.publicationsUrl,
    fetchPublications,
    DEFAULT_PUBLICATIONS_DATA
  );

  return { publicationsData: data, isLoading, error };
}
