import { API_CONFIG } from '../config/apiConfig.js';
import { FEATURE_FLAGS } from '../config/featureFlags.js';
import { DEFAULT_HERO_BANNER_DATA } from '../data/bannerFallback.js';
import { assetUrl } from '../utils/assetUrl.js';

function normalizeStages(stages) {
  if (!Array.isArray(stages) || stages.length === 0) {
    return DEFAULT_HERO_BANNER_DATA.stages;
  }

  return stages.map((stage, idx) => {
    const fallback =
      DEFAULT_HERO_BANNER_DATA.stages[idx] || DEFAULT_HERO_BANNER_DATA.stages[0];
    return {
      id: stage.id ?? fallback.id ?? `stage-${idx + 1}`,
      num: stage.num ?? String(idx + 1).padStart(2, '0'),
      title: stage.title ?? fallback.title,
      image: assetUrl(stage.image ?? stage.imageUrl ?? fallback.image),
      accentColor: stage.accentColor ?? fallback.accentColor,
      darkAccentColor: stage.darkAccentColor ?? fallback.darkAccentColor,
    };
  });
}

function normalizeBannerPayload(payload) {
  const source = payload?.data && typeof payload.data === 'object' ? payload.data : payload;
  if (!source || typeof source !== 'object') {
    return DEFAULT_HERO_BANNER_DATA;
  }

  return {
    headline: source.headline || DEFAULT_HERO_BANNER_DATA.headline,
    subline: source.subline || DEFAULT_HERO_BANNER_DATA.subline,
    introParagraph: source.introParagraph || DEFAULT_HERO_BANNER_DATA.introParagraph,
    buttons: {
      primary: source.buttons?.primary || DEFAULT_HERO_BANNER_DATA.buttons.primary,
      primaryLink:
        source.buttons?.primaryLink || DEFAULT_HERO_BANNER_DATA.buttons.primaryLink,
      secondary: source.buttons?.secondary || DEFAULT_HERO_BANNER_DATA.buttons.secondary,
      secondaryLink:
        !FEATURE_FLAGS.showFocusAreasPage &&
        typeof source.buttons?.secondaryLink === 'string' &&
        source.buttons.secondaryLink.startsWith('/focus-areas')
          ? '/insights#policy'
          : source.buttons?.secondaryLink || DEFAULT_HERO_BANNER_DATA.buttons.secondaryLink,
    },
    stages: normalizeStages(source.stages),
  };
}

/**
 * Fetches hero banner content and stage images from the configured backend API URL.
 * Falls back cleanly to DEFAULT_HERO_BANNER_DATA when no URL is set or on request failure.
 */
export async function fetchHeroBanner(signal) {
  const endpoint = API_CONFIG.heroBannerUrl?.trim();
  if (!endpoint) {
    return DEFAULT_HERO_BANNER_DATA;
  }

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Hero banner request failed with status ${response.status}`);
  }

  const json = await response.json();
  return normalizeBannerPayload(json);
}
