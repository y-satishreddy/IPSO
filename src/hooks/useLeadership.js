import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_LEADERSHIP_DATA } from '../data/leadershipFallback.js';
import { fetchLeadership } from '../services/leadershipService.js';
import { useApiData } from './useApiData.js';

export function useLeadership() {
  const { data, isLoading, error } = useApiData(
    API_CONFIG.leadershipUrl,
    fetchLeadership,
    DEFAULT_LEADERSHIP_DATA
  );

  return { leadershipData: data, isLoading, error };
}
