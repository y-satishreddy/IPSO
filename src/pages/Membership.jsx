import { PageCapsules } from '../components/common/PageCapsules.jsx';
import { MembershipBanner } from '../components/sections/membership/MembershipBanner.jsx';
import { MembershipCategoriesSection } from '../components/sections/membership/MembershipCategoriesSection.jsx';
import { BecomeMemberSection } from '../components/sections/membership/BecomeMemberSection.jsx';
import { OurMembersSection } from '../components/sections/membership/OurMembersSection.jsx';
import { CommitteesSection } from '../components/sections/membership/CommitteesSection.jsx';

const MEMBERSHIP_CAPSULES = [
  { id: 'categories', label: 'Membership Categories' },
  { id: 'join', label: 'Become a Member' },
  { id: 'our-members', label: 'Our Members' },
  { id: 'committees', label: 'Committees' },
];

export function Membership() {
  return (
    <>
      <MembershipBanner />
      <PageCapsules items={MEMBERSHIP_CAPSULES} />
      <MembershipCategoriesSection />
      <BecomeMemberSection />
      <OurMembersSection />
      <CommitteesSection />
    </>
  );
}

export default Membership;
