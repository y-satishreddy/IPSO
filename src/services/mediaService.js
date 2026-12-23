import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_MEDIA_COVERAGE_DATA } from '../data/mediaFallback.js';

function normalizeMediaItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return DEFAULT_MEDIA_COVERAGE_DATA.items;
  }

  return items.map((item, idx) => {
    const fallback =
      DEFAULT_MEDIA_COVERAGE_DATA.items[idx] || DEFAULT_MEDIA_COVERAGE_DATA.items[0];
    return {
      id: item.id ?? `media-${idx + 1}`,
      outlet: item.outlet || item.source || fallback.outlet,
      headline: item.headline || item.title || fallback.headline,
      link: item.link || item.url || fallback.link,
    };
  });
}

function normalizeMediaPayload(payload) {
  const source = payload?.data && typeof payload.data === 'object' ? payload.data : payload;

  if (Array.isArray(source)) {
    return {
      ...DEFAULT_MEDIA_COVERAGE_DATA,
      items: normalizeMediaItems(source),
    };
  }

  if (!source || typeof source !== 'object') {
    return DEFAULT_MEDIA_COVERAGE_DATA;
  }

  return {
    heading: source.heading || source.title || DEFAULT_MEDIA_COVERAGE_DATA.heading,
    subheading: source.subheading || source.description || DEFAULT_MEDIA_COVERAGE_DATA.subheading,
    items: normalizeMediaItems(source.items),
  };
}

/**
 * Fetches Media Coverage section payload from the configured backend API URL.
 */
export async function fetchMediaCoverage(signal) {
  const endpoint = API_CONFIG.mediaCoverageUrl?.trim();
  if (!endpoint) {
    return DEFAULT_MEDIA_COVERAGE_DATA;
  }

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Media coverage request failed with status ${response.status}`);
  }

  const json = await response.json();
  return normalizeMediaPayload(json);
}
