import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_FLAGSHIP_REPORT_DATA } from '../data/reportFallback.js';
import { fetchFlagshipReport } from '../services/reportService.js';
import { useApiData } from './useApiData.js';

export function useFlagshipReport() {
  const { data, isLoading, error } = useApiData(
    API_CONFIG.flagshipReportUrl,
    fetchFlagshipReport,
    DEFAULT_FLAGSHIP_REPORT_DATA
  );

  return { reportData: data, isLoading, error };
}
