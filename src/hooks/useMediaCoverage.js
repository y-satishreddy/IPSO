import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_MEDIA_COVERAGE_DATA } from '../data/mediaFallback.js';
import { fetchMediaCoverage } from '../services/mediaService.js';
import { useApiData } from './useApiData.js';

export function useMediaCoverage() {
  const { data, isLoading, error } = useApiData(
    API_CONFIG.mediaCoverageUrl,
    fetchMediaCoverage,
    DEFAULT_MEDIA_COVERAGE_DATA
  );

  return { mediaData: data, isLoading, error };
}
