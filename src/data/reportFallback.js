export const DEFAULT_FLAGSHIP_REPORT_DATA = {
  badge: 'Flagship report · BCG and IPSO, 2025',
  headline: 'Unleashing the Tiger: The Indian CRDMO Sector',
  description:
    'Our report with Boston Consulting Group sets out the opportunity for India’s CRDMO sector and what it will take to realise it: investment, talent, supply-chain strength and enabling policy.',
  ctaText: 'Download the report (PDF)',
  ctaUrl:
    'https://web-assets.bcg.com/45/16/f1efbcae4bb7a0a270fbfc9ab496/bcg-ipso-whitepaper-unleashing-the-tiger.pdf',
  chart: {
    headlineMetric: 'USD 22–25 bn',
    metricSubtitle: 'Projected Indian CRDMO sector size by 2035',
    cagrBadge: '~15% CAGR · ~7× expansion',
    todayBar: {
      label: 'India today (2025)',
      value: '~USD 3–3.5 bn',
      note: '2–3% global share',
      basePercent: 12,
      rangePercent: 2,
    },
    projectedBar: {
      label: 'Potential by 2035',
      value: 'USD 22–25 bn',
      basePercent: 88,
      rangePercent: 12,
      rangeTag: '22–25',
    },
    ticks: ['$0', '$5B', '$10B', '$15B', '$20B', '$25B'],
    legendBase: 'Base estimate ($3B / $22B)',
    legendUpper: 'Upper projection range',
    source: 'Source: BCG–IPSO (2025)',
  },
};
