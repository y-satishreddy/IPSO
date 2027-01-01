import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_FLAGSHIP_REPORT_DATA } from '../data/reportFallback.js';

function clampPercent(value, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(100, num));
}

function normalizeReportPayload(payload) {
  const source = payload?.data && typeof payload.data === 'object' ? payload.data : payload;
  if (!source || typeof source !== 'object') {
    return DEFAULT_FLAGSHIP_REPORT_DATA;
  }

  const fb = DEFAULT_FLAGSHIP_REPORT_DATA;
  const chart = source.chart && typeof source.chart === 'object' ? source.chart : {};
  const fbChart = fb.chart;

  const today = chart.todayBar && typeof chart.todayBar === 'object' ? chart.todayBar : {};
  const projected =
    chart.projectedBar && typeof chart.projectedBar === 'object' ? chart.projectedBar : {};

  return {
    badge: source.badge || fb.badge,
    headline: source.headline || fb.headline,
    description: source.description || fb.description,
    ctaText: source.ctaText || fb.ctaText,
    ctaUrl: source.ctaUrl || source.pdfUrl || fb.ctaUrl,
    chart: {
      headlineMetric: chart.headlineMetric || fbChart.headlineMetric,
      metricSubtitle: chart.metricSubtitle || fbChart.metricSubtitle,
      cagrBadge: chart.cagrBadge || fbChart.cagrBadge,
      todayBar: {
        label: today.label || fbChart.todayBar.label,
        value: today.value || fbChart.todayBar.value,
        note: today.note || fbChart.todayBar.note,
        basePercent: clampPercent(today.basePercent, fbChart.todayBar.basePercent),
        rangePercent: clampPercent(today.rangePercent, fbChart.todayBar.rangePercent),
      },
      projectedBar: {
        label: projected.label || fbChart.projectedBar.label,
        value: projected.value || fbChart.projectedBar.value,
        basePercent: clampPercent(projected.basePercent, fbChart.projectedBar.basePercent),
        rangePercent: clampPercent(projected.rangePercent, fbChart.projectedBar.rangePercent),
        rangeTag: projected.rangeTag || fbChart.projectedBar.rangeTag,
      },
      ticks:
        Array.isArray(chart.ticks) && chart.ticks.length > 0 ? chart.ticks : fbChart.ticks,
      legendBase: chart.legendBase || fbChart.legendBase,
      legendUpper: chart.legendUpper || fbChart.legendUpper,
      source: chart.source || fbChart.source,
    },
  };
}

/**
 * Fetches the Flagship Report section payload from the configured backend API URL.
 */
export async function fetchFlagshipReport(signal) {
  const endpoint = API_CONFIG.flagshipReportUrl?.trim();
  if (!endpoint) {
    return DEFAULT_FLAGSHIP_REPORT_DATA;
  }

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Flagship report request failed with status ${response.status}`);
  }

  const json = await response.json();
  return normalizeReportPayload(json);
}
