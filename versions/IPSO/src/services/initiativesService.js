import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_CURRENT_INITIATIVES_DATA } from '../data/initiativesFallback.js';

function normalizeItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return DEFAULT_CURRENT_INITIATIVES_DATA.items;
  }

  return items.map((item, idx) => {
    const fallback =
      DEFAULT_CURRENT_INITIATIVES_DATA.items[idx] ||
      DEFAULT_CURRENT_INITIATIVES_DATA.items[0];
    return {
      id: item.id ?? `initiative-${idx + 1}`,
      status: item.status || fallback.status,
      title: item.title || fallback.title,
      summary: item.summary ?? item.description ?? fallback.summary,
    };
  });
}

function normalizeInitiativesPayload(payload) {
  const source = payload?.data && typeof payload.data === 'object' ? payload.data : payload;

  if (Array.isArray(source)) {
    return {
      ...DEFAULT_CURRENT_INITIATIVES_DATA,
      items: normalizeItems(source),
    };
  }

  if (!source || typeof source !== 'object') {
    return DEFAULT_CURRENT_INITIATIVES_DATA;
  }

  return {
    heading: source.heading || source.title || DEFAULT_CURRENT_INITIATIVES_DATA.heading,
    subheading:
      source.subheading || source.subtitle || DEFAULT_CURRENT_INITIATIVES_DATA.subheading,
    ctaText: source.ctaText || DEFAULT_CURRENT_INITIATIVES_DATA.ctaText,
    ctaLink: source.ctaLink || DEFAULT_CURRENT_INITIATIVES_DATA.ctaLink,
    items: normalizeItems(source.items),
  };
}

/**
 * Fetches the Current Initiatives section data from the configured backend API URL.
 * Falls back cleanly to DEFAULT_CURRENT_INITIATIVES_DATA when unconfigured or on failure.
 */
export async function fetchCurrentInitiatives(signal) {
  const endpoint = API_CONFIG.currentInitiativesUrl?.trim();
  if (!endpoint) {
    return DEFAULT_CURRENT_INITIATIVES_DATA;
  }

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Current initiatives request failed with status ${response.status}`);
  }

  const json = await response.json();
  return normalizeInitiativesPayload(json);
}
