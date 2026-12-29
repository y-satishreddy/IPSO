import { InsightsBanner } from '../components/sections/insights/InsightsBanner.jsx';
import { PublicationsSection } from '../components/sections/insights/PublicationsSection.jsx';
import { PolicyEngagementSection } from '../components/sections/insights/PolicyEngagementSection.jsx';
import { NewsUpdatesSection } from '../components/sections/insights/NewsUpdatesSection.jsx';
import { MediaCoverageSection } from '../components/sections/insights/MediaCoverageSection.jsx';

export function Insights() {
  return (
    <>
      <InsightsBanner />
      <PublicationsSection />
      <PolicyEngagementSection />
      <NewsUpdatesSection />
      <MediaCoverageSection />
    </>
  );
}

export default Insights;
