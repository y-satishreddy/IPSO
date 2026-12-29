import { MembershipBanner } from '../components/sections/membership/MembershipBanner.jsx';
import { MembershipCategoriesSection } from '../components/sections/membership/MembershipCategoriesSection.jsx';
import { BecomeMemberSection } from '../components/sections/membership/BecomeMemberSection.jsx';
import { OurMembersSection } from '../components/sections/membership/OurMembersSection.jsx';
import { CommitteesSection } from '../components/sections/membership/CommitteesSection.jsx';

export function Membership() {
  return (
    <>
      <MembershipBanner />
      <MembershipCategoriesSection />
      <BecomeMemberSection />
      <OurMembersSection />
      <CommitteesSection />
    </>
  );
}

export default Membership;
