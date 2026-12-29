import { FocusAreasBanner } from '../components/sections/focus-areas/FocusAreasBanner.jsx';
import { FocusAreasNoticeSection } from '../components/sections/focus-areas/FocusAreasNoticeSection.jsx';
import { FocusAreasListSection } from '../components/sections/focus-areas/FocusAreasListSection.jsx';

export function FocusAreas() {
  return (
    <>
      <FocusAreasBanner />
      <FocusAreasNoticeSection />
      <FocusAreasListSection />
    </>
  );
}

export default FocusAreas;
