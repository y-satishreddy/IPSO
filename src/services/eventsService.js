import { API_CONFIG } from '../config/apiConfig.js';
import { DEFAULT_EVENTS_PAGE_DATA } from '../data/eventsFallback.js';

function normalizeBanner(banner) {
  const fb = DEFAULT_EVENTS_PAGE_DATA.banner;
  if (!banner || typeof banner !== 'object') {
    return fb;
  }

  return {
    headline: banner.headline || banner.title || fb.headline,
    subline: banner.subline || banner.description || fb.subline,
  };
}

function normalizeSchedule(schedule) {
  const fb = DEFAULT_EVENTS_PAGE_DATA.schedule;
  if (!schedule || typeof schedule !== 'object') {
    return fb;
  }

  return {
    heading: schedule.heading || schedule.title || fb.heading,
    subheading: schedule.subheading || schedule.description || fb.subheading,
    contactEmail: schedule.contactEmail || fb.contactEmail,
  };
}

function normalizeEventsList(events) {
  if (!Array.isArray(events) || events.length === 0) {
    return DEFAULT_EVENTS_PAGE_DATA.events;
  }

  return events.map((item, idx) => {
    const fallback =
      DEFAULT_EVENTS_PAGE_DATA.events[idx] || DEFAULT_EVENTS_PAGE_DATA.events[0];
    return {
      id: item.id ?? `event-${idx + 1}`,
      status: item.status || fallback.status,
      category: item.category || fallback.category,
      date: item.date || fallback.date,
      location: item.location || fallback.location,
      title: item.title || fallback.title,
      summary: item.summary ?? item.description ?? fallback.summary,
      featured: Boolean(item.featured),
      link: item.link || undefined,
    };
  });
}

function normalizeFeaturedEvent(featuredEvent, normalizedEvents, fallbackEmail) {
  const fromEvents = normalizedEvents.find((ev) => ev.featured) || normalizedEvents[0];
  const fb = DEFAULT_EVENTS_PAGE_DATA.featuredEvent;
  const base = featuredEvent && typeof featuredEvent === 'object' ? featuredEvent : fromEvents || fb;

  return {
    id: base.id || fb.id,
    status: base.status || fb.status,
    category: base.category || fb.category,
    date: base.date || fb.date,
    location: base.location || fb.location,
    title: base.title || fb.title,
    summary: base.summary ?? base.description ?? fb.summary,
    ctaText: base.ctaText || fb.ctaText,
    contactEmail: base.contactEmail || fallbackEmail || fb.contactEmail,
  };
}

function normalizeEnquiries(enquiries) {
  const fb = DEFAULT_EVENTS_PAGE_DATA.enquiries;
  if (!enquiries || typeof enquiries !== 'object') {
    return fb;
  }

  return {
    heading: enquiries.heading || enquiries.title || fb.heading,
    description: enquiries.description || enquiries.summary || fb.description,
    ctaText: enquiries.ctaText || fb.ctaText,
    ctaLink: enquiries.ctaLink || fb.ctaLink,
  };
}

function normalizeEventsPagePayload(payload) {
  const source = payload?.data && typeof payload.data === 'object' ? payload.data : payload;
  if (!source || typeof source !== 'object') {
    return DEFAULT_EVENTS_PAGE_DATA;
  }

  if (Array.isArray(source)) {
    const normalizedEvents = normalizeEventsList(source);
    return {
      ...DEFAULT_EVENTS_PAGE_DATA,
      events: normalizedEvents,
      featuredEvent: normalizeFeaturedEvent(
        null,
        normalizedEvents,
        DEFAULT_EVENTS_PAGE_DATA.schedule.contactEmail
      ),
    };
  }

  const schedule = normalizeSchedule(source.schedule);
  const events = normalizeEventsList(source.events ?? source.items);

  return {
    banner: normalizeBanner(source.banner),
    featuredEvent: normalizeFeaturedEvent(
      source.featuredEvent ?? source.featured,
      events,
      schedule.contactEmail
    ),
    schedule,
    events,
    enquiries: normalizeEnquiries(source.enquiries),
  };
}

/**
 * Fetches the complete Events page payload (banner, featuredEvent, schedule, events, enquiries)
 * in a single API call, filling in defaults for any missing fields.
 */
export async function fetchEventsPage(signal) {
  const endpoint = API_CONFIG.eventsPageUrl?.trim();
  if (!endpoint) {
    return DEFAULT_EVENTS_PAGE_DATA;
  }

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Events page request failed with status ${response.status}`);
  }

  const json = await response.json();
  return normalizeEventsPagePayload(json);
}
