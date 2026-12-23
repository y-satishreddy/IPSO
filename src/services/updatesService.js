import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_LATEST_UPDATES_DATA } from '../data/updatesFallback.js';

function normalizeUpdatesItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return DEFAULT_LATEST_UPDATES_DATA.items;
  }

  return items.map((item, idx) => {
    const fallback =
      DEFAULT_LATEST_UPDATES_DATA.items[idx] || DEFAULT_LATEST_UPDATES_DATA.items[0];
    const id = item.id ?? `update-${idx + 1}`;
    return {
      id,
      date: item.date || fallback.date,
      title: item.title || fallback.title,
      summary: item.summary ?? item.description ?? fallback.summary,
      link: item.link || `/insights#${id}`,
    };
  });
}

function normalizeUpdatesPayload(payload) {
  const source = payload?.data && typeof payload.data === 'object' ? payload.data : payload;

  if (Array.isArray(source)) {
    return {
      ...DEFAULT_LATEST_UPDATES_DATA,
      items: normalizeUpdatesItems(source),
    };
  }

  if (!source || typeof source !== 'object') {
    return DEFAULT_LATEST_UPDATES_DATA;
  }

  return {
    heading: source.heading || source.title || DEFAULT_LATEST_UPDATES_DATA.heading,
    ctaText: source.ctaText || DEFAULT_LATEST_UPDATES_DATA.ctaText,
    ctaLink: source.ctaLink || DEFAULT_LATEST_UPDATES_DATA.ctaLink,
    items: normalizeUpdatesItems(source.items),
  };
}

/**
 * Fetches Latest Updates section payload from the configured backend API URL.
 */
export async function fetchLatestUpdates(signal) {
  const endpoint = API_CONFIG.latestUpdatesUrl?.trim();
  if (!endpoint) {
    return DEFAULT_LATEST_UPDATES_DATA;
  }

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Latest updates request failed with status ${response.status}`);
  }

  const json = await response.json();
  return normalizeUpdatesPayload(json);
}
