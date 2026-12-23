import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_LEADERSHIP_DATA } from '../data/leadershipFallback.js';

function deriveInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'IP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function normalizePerson(person, isSecretariatDefault = false) {
  const name = person?.name || 'Member Representative';
  return {
    name,
    role: person?.role || (isSecretariatDefault ? 'Secretariat' : 'Executive Committee'),
    company: person?.company || '',
    initials: person?.initials || deriveInitials(name),
    email: person?.email || '',
    image: person?.image || person?.imageUrl || '',
    isSecretariat:
      typeof person?.isSecretariat === 'boolean' ? person.isSecretariat : isSecretariatDefault,
  };
}

function normalizeLeadershipPayload(payload) {
  const source = payload?.data && typeof payload.data === 'object' ? payload.data : payload;
  if (!source || typeof source !== 'object') {
    return DEFAULT_LEADERSHIP_DATA;
  }

  // Supports either { people: [...] } or { leadership: [...], secretariat: [...] }
  if (Array.isArray(source.people) && source.people.length > 0) {
    const normalized = source.people.map((p) => normalizePerson(p, Boolean(p.isSecretariat)));
    return {
      heading: source.heading || DEFAULT_LEADERSHIP_DATA.heading,
      subheading: source.subheading || DEFAULT_LEADERSHIP_DATA.subheading,
      leadership: normalized.filter((p) => !p.isSecretariat),
      secretariat: normalized.filter((p) => p.isSecretariat),
    };
  }

  const rawLeadership =
    Array.isArray(source.leadership) && source.leadership.length > 0
      ? source.leadership
      : DEFAULT_LEADERSHIP_DATA.leadership;

  const rawSecretariat =
    Array.isArray(source.secretariat) && source.secretariat.length > 0
      ? source.secretariat
      : DEFAULT_LEADERSHIP_DATA.secretariat;

  return {
    heading: source.heading || DEFAULT_LEADERSHIP_DATA.heading,
    subheading: source.subheading || DEFAULT_LEADERSHIP_DATA.subheading,
    leadership: rawLeadership.map((p) => normalizePerson(p, false)),
    secretariat: rawSecretariat.map((p) => normalizePerson(p, true)),
  };
}

/**
 * Fetches Leadership & Secretariat data from the configured backend API URL.
 */
export async function fetchLeadership(signal) {
  const endpoint = API_CONFIG.leadershipUrl?.trim();
  if (!endpoint) {
    return DEFAULT_LEADERSHIP_DATA;
  }

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Leadership request failed with status ${response.status}`);
  }

  const json = await response.json();
  return normalizeLeadershipPayload(json);
}
