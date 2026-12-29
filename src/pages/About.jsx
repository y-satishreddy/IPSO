import { AboutBanner } from '../components/sections/about/AboutBanner.jsx';
import { WhoWeAreSection } from '../components/sections/about/WhoWeAreSection.jsx';
import { OurStorySection } from '../components/sections/about/OurStorySection.jsx';
import { PurposeVisionMissionSection } from '../components/sections/about/PurposeVisionMissionSection.jsx';
import { LeadershipSection } from '../components/sections/about/LeadershipSection.jsx';
import { GovernanceSection } from '../components/sections/about/GovernanceSection.jsx';
import { EcosystemSection } from '../components/sections/about/EcosystemSection.jsx';

export function About() {
  return (
    <>
      <AboutBanner />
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
