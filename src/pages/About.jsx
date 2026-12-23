import { PageCapsules } from '../components/common/PageCapsules.jsx';
import { AboutBanner } from '../components/sections/about/AboutBanner.jsx';
import { WhoWeAreSection } from '../components/sections/about/WhoWeAreSection.jsx';
import { OurStorySection } from '../components/sections/about/OurStorySection.jsx';
import { PurposeVisionMissionSection } from '../components/sections/about/PurposeVisionMissionSection.jsx';
import { LeadershipSection } from '../components/sections/about/LeadershipSection.jsx';
import { GovernanceSection } from '../components/sections/about/GovernanceSection.jsx';
import { EcosystemSection } from '../components/sections/about/EcosystemSection.jsx';

const ABOUT_CAPSULES = [
  { id: 'who-we-are', label: 'Who we are' },
  { id: 'our-story', label: 'Our story' },
  { id: 'purpose', label: 'Purpose, Vision & Mission' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'governance', label: 'Governance' },
  { id: 'ecosystem', label: 'The CRDMO Ecosystem' },
];

export function About() {
  return (
    <>
      <AboutBanner />
      <PageCapsules items={ABOUT_CAPSULES} />
      <WhoWeAreSection />
      <OurStorySection />
      <PurposeVisionMissionSection />
      <LeadershipSection />
      <GovernanceSection />
      <EcosystemSection />
    </>
  );
}

export default About;
