export const DEFAULT_EVENTS_PAGE_DATA = {
  banner: {
    headline: 'Events',
    subline:
      'Roundtables, policy dialogues, regulatory working sessions and sector convenings across India’s CRDMO ecosystem.',
  },
  featuredEvent: {
    id: 'annual-crdmo-dialogue',
    status: 'Upcoming',
    category: 'Policy & Regulatory',
    date: 'May 2026',
    location: 'New Delhi',
    title: 'IPSO Annual CRDMO Policy & Regulatory Dialogue',
    summary:
      'Senior leadership convening bringing together member CEOs, the Department of Pharmaceuticals, and regulatory heads to review the CRDMO Regulatory Framework and multi-product clearance pathways.',
    ctaText: 'Request invitation',
    contactEmail: 'director@ipso.in',
  },
  schedule: {
    heading: 'Programme schedule',
    subheading:
      'Sample IPSO programme view illustrating upcoming working group sessions, forums, and past sector convenings.',
    contactEmail: 'director@ipso.in',
  },
  events: [
    {
      id: 'annual-crdmo-dialogue',
      status: 'Upcoming',
      category: 'Policy & Regulatory',
      date: 'May 2026',
      location: 'New Delhi',
      title: 'IPSO Annual CRDMO Policy & Regulatory Dialogue',
      summary:
        'Senior leadership convening bringing together member CEOs, the Department of Pharmaceuticals, and regulatory heads to review the CRDMO Regulatory Framework and multi-product clearance pathways.',
      featured: true,
    },
    {
      id: 'regulatory-sandbox-workshop',
      status: 'Upcoming',
      category: 'Regulatory Working Group',
      date: 'June 2026',
      location: 'Hyderabad',
      title: 'CRDMO Regulatory Framework & Sandbox Workshop',
      summary:
        'Technical working group session chaired with regulatory leaders across founding members to consolidate evidence from the Barrier Assessment across discovery, development, and GMP manufacturing.',
    },
    {
      id: 'supply-chain-import-forum',
      status: 'Upcoming',
      category: 'Supply Chain Committee',
      date: 'July 2026',
      location: 'Bengaluru',
      title: 'Research Material & Precious Metal Import Facilitation Forum',
      summary:
        'Operational roundtable on CTH 2843 import mechanisms, animal-derived research material licensing, and resilient local supplier networks for Indian CRDMO operations.',
    },
    {
      id: 'talent-academia-conclave',
      status: 'Upcoming',
      category: 'HR & Talent Committee',
      date: 'August 2026',
      location: 'Hyderabad',
      title: 'Industry–Academia CRDMO Talent & Skilling Conclave',
      summary:
        'Collaborative forum uniting HR leaders from IPSO member companies with premier chemistry, biotechnology, and process engineering institutions on industry-ready curricula.',
    },
    {
      id: 'bioasia-2025-launch',
      status: 'Past Convening',
      category: 'Sector Launch',
      date: 'February 2025',
      location: 'BioAsia · Hyderabad',
      title: 'Official Launch of IPSO & BCG–IPSO Report Release',
      summary:
        'Eleven of India’s leading CRDMO companies launched IPSO at BioAsia 2025 alongside the BCG–IPSO white paper “Unleashing the Tiger: The Indian CRDMO Sector”.',
      link: '/insights#news-launch',
    },
  ],
  enquiries: {
    heading: 'Propose a roundtable or sector dialogue',
    description:
      'Member companies, regulators and academic institutions can coordinate programme enquiries directly with the IPSO Secretariat.',
    ctaText: 'Contact Secretariat',
    ctaLink: '/contact',
  },
};
