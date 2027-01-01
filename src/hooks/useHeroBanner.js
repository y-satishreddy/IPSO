import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_HERO_BANNER_DATA } from '../data/bannerFallback.js';
import { fetchHeroBanner } from '../services/bannerService.js';
import { useApiData } from './useApiData.js';

export function useHeroBanner() {
  const { data, isLoading, error } = useApiData(
    API_CONFIG.heroBannerUrl,
    fetchHeroBanner,
    DEFAULT_HERO_BANNER_DATA
  );

  return { banner: data, isLoading, error };
}
