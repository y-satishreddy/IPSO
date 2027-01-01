/**
 * Backend API endpoints configuration.
 * Paste your backend API URLs here (or set VITE_* variables in .env)
 * to switch from local fallback data to live backend responses.
 */
export const API_CONFIG = {
  heroBannerUrl: import.meta.env.VITE_HERO_BANNER_API_URL || '',
  currentInitiativesUrl: import.meta.env.VITE_CURRENT_INITIATIVES_API_URL || '',
  flagshipReportUrl: import.meta.env.VITE_FLAGSHIP_REPORT_API_URL || '',
  latestUpdatesUrl: import.meta.env.VITE_LATEST_UPDATES_API_URL || '',
  leadershipUrl: import.meta.env.VITE_LEADERSHIP_API_URL || '',
  ecosystemUrl: import.meta.env.VITE_ECOSYSTEM_API_URL || '',
  publicationsUrl: import.meta.env.VITE_PUBLICATIONS_API_URL || '',
  mediaCoverageUrl: import.meta.env.VITE_MEDIA_COVERAGE_API_URL || '',
  eventsPageUrl: import.meta.env.VITE_EVENTS_PAGE_API_URL || '',
};
