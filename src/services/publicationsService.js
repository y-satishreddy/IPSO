import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_PUBLICATIONS_DATA } from '../data/publicationsFallback.js';

function normalizePublicationItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return DEFAULT_PUBLICATIONS_DATA.items;
  }

  return items.map((item, idx) => {
    const fallback =
      DEFAULT_PUBLICATIONS_DATA.items[idx] || DEFAULT_PUBLICATIONS_DATA.items[0];
    return {
      id: item.id ?? `publication-${idx + 1}`,
      badge: item.badge || fallback.badge,
      title: item.title || item.headline || fallback.title,
      description: item.description ?? item.summary ?? fallback.description,
      ctaText: item.ctaText || fallback.ctaText,
      ctaUrl: item.ctaUrl || item.pdfUrl || item.url || fallback.ctaUrl,
    };
  });
}

function normalizePublicationsPayload(payload) {
  const source = payload?.data && typeof payload.data === 'object' ? payload.data : payload;

  if (Array.isArray(source)) {
    return {
      ...DEFAULT_PUBLICATIONS_DATA,
      items: normalizePublicationItems(source),
    };
  }

  if (!source || typeof source !== 'object') {
    return DEFAULT_PUBLICATIONS_DATA;
  }

  // Support both { items: [...] } and a single publication object response
  const rawItems = Array.isArray(source.items)
    ? source.items
    : source.title || source.headline
      ? [source]
      : DEFAULT_PUBLICATIONS_DATA.items;

  return {
    heading: source.heading || DEFAULT_PUBLICATIONS_DATA.heading,
    items: normalizePublicationItems(rawItems),
  };
}

/**
 * Fetches Publications section payload from the configured backend API URL.
 */
export async function fetchPublications(signal) {
  const endpoint = API_CONFIG.publicationsUrl?.trim();
  if (!endpoint) {
    return DEFAULT_PUBLICATIONS_DATA;
  }

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Publications request failed with status ${response.status}`);
  }

  const json = await response.json();
  return normalizePublicationsPayload(json);
}
