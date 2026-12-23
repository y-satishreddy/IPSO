import { PageCapsules } from '../components/common/PageCapsules.jsx';
import { InsightsBanner } from '../components/sections/insights/InsightsBanner.jsx';
import { PublicationsSection } from '../components/sections/insights/PublicationsSection.jsx';
import { PolicyEngagementSection } from '../components/sections/insights/PolicyEngagementSection.jsx';
import { NewsUpdatesSection } from '../components/sections/insights/NewsUpdatesSection.jsx';
import { MediaCoverageSection } from '../components/sections/insights/MediaCoverageSection.jsx';

const INSIGHTS_CAPSULES = [
  { id: 'publications', label: 'Publications' },
  { id: 'policy', label: 'Policy engagement' },
  { id: 'news', label: 'News & updates' },
  { id: 'media', label: 'Media coverage' },
];

export function Insights() {
  return (
    <>
      <InsightsBanner />
      <PageCapsules items={INSIGHTS_CAPSULES} />
      <PublicationsSection />
      <PolicyEngagementSection />
      <NewsUpdatesSection />
      <MediaCoverageSection />
    </>
  );
}

export default Insights;
