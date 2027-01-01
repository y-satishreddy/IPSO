import { HeroBanner } from '../components/sections/HeroBanner.jsx';
import { FoundingMembersStrip } from '../components/sections/FoundingMembersStrip.jsx';
import { CurrentInitiatives } from '../components/sections/CurrentInitiatives.jsx';
import { FocusAreasSection } from '../components/sections/FocusAreasSection.jsx';
import { FlagshipReport } from '../components/sections/FlagshipReport.jsx';
import { LatestUpdates } from '../components/sections/LatestUpdates.jsx';

export function Home() {
  return (
    <>
      <HeroBanner />
      <FoundingMembersStrip />
      <CurrentInitiatives />
      <FocusAreasSection />
      <FlagshipReport />
      <LatestUpdates />
    </>
  );
}

export default Home;
