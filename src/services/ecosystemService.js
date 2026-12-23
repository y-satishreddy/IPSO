import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_ECOSYSTEM_DATA } from '../data/ecosystemFallback.js';

function normalizeMetrics(metrics) {
  if (!Array.isArray(metrics) || metrics.length === 0) {
    return DEFAULT_ECOSYSTEM_DATA.metrics;
  }

  return metrics.map((metric, idx) => {
    const fallback =
      DEFAULT_ECOSYSTEM_DATA.metrics[idx] || DEFAULT_ECOSYSTEM_DATA.metrics[0];
    return {
      value: metric?.value || fallback.value,
      label: metric?.label || fallback.label,
      accent: metric?.accent === 'orange' ? 'orange' : 'green',
    };
  });
}

function normalizeEcosystemPayload(payload) {
  const source = payload?.data && typeof payload.data === 'object' ? payload.data : payload;
  if (!source || typeof source !== 'object') {
    return DEFAULT_ECOSYSTEM_DATA;
  }

  const paragraphs =
    Array.isArray(source.paragraphs) && source.paragraphs.length > 0
      ? source.paragraphs
      : DEFAULT_ECOSYSTEM_DATA.paragraphs;

  return {
    heading: source.heading || DEFAULT_ECOSYSTEM_DATA.heading,
    paragraphs,
    metrics: normalizeMetrics(source.metrics),
    source: source.source || DEFAULT_ECOSYSTEM_DATA.source,
  };
}

/**
 * Fetches The CRDMO Ecosystem section payload from the configured backend API URL.
 */
export async function fetchEcosystem(signal) {
  const endpoint = API_CONFIG.ecosystemUrl?.trim();
  if (!endpoint) {
    return DEFAULT_ECOSYSTEM_DATA;
  }

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Ecosystem request failed with status ${response.status}`);
  }

  const json = await response.json();
  return normalizeEcosystemPayload(json);
}
