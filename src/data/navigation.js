import { FEATURE_FLAGS } from '../config/featureFlags.js';

export const PRIMARY_NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    to: '/',
  },
  {
    id: 'about',
    label: 'About IPSO',
    to: '/about',
    sections: [
      { id: 'who-we-are', label: 'Who we are' },
      { id: 'our-story', label: 'Our story' },
      { id: 'purpose', label: 'Purpose, Vision & Mission' },
      { id: 'leadership', label: 'Leadership' },
      { id: 'governance', label: 'Governance' },
      { id: 'ecosystem', label: 'The CRDMO Ecosystem' },
    ],
  },
  {
    id: 'membership',
    label: 'Membership',
    to: '/membership',
    sections: [
      { id: 'categories', label: 'Membership Categories' },
      { id: 'join', label: 'Become a Member' },
      { id: 'our-members', label: 'Our Members' },
      { id: 'committees', label: 'Committees' },
    ],
  },
  ...(FEATURE_FLAGS.showFocusAreasPage
    ? [
        {
          id: 'focus-areas',
          label: 'Focus Areas',
          to: '/focus-areas',
        },
      ]
    : []),
  {
    id: 'insights',
    label: 'Insights & Media',
    to: '/insights',
    sections: [
      { id: 'publications', label: 'Publications' },
      { id: 'policy', label: 'Policy engagement' },
      { id: 'news', label: 'News & updates' },
      { id: 'media', label: 'Media coverage' },
    ],
  },
  {
    id: 'events',
    label: 'Events',
    to: '/events',
    sections: [
      { id: 'all', label: 'All events', to: '/events' },
      { id: 'upcoming', label: 'Upcoming', to: '/events?status=upcoming' },
      { id: 'past', label: 'Past convenings', to: '/events?status=past' },
    ],
  },
];
