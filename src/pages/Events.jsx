import { useState } from 'react';
import { useEventsPage } from '../hooks/useEventsPage.js';
import { EventsBanner } from '../components/sections/events/EventsBanner.jsx';
import { EventsFilterStrip } from '../components/sections/events/EventsFilterStrip.jsx';
import { FeaturedEventSection } from '../components/sections/events/FeaturedEventSection.jsx';
import { ProgrammeScheduleSection } from '../components/sections/events/ProgrammeScheduleSection.jsx';
import { EventsEnquiriesSection } from '../components/sections/events/EventsEnquiriesSection.jsx';

function EventsPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading events page" className="animate-pulse">
      {/* Banner Skeleton */}
      <section className="py-12 sm:py-16 bg-[#FAFAFA] border-b border-black/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-4">
          <div className="h-10 sm:h-12 w-40 rounded-lg bg-neutral-200/80" />
          <div className="h-6 w-full max-w-2xl rounded bg-neutral-200/70" />
        </div>
      </section>

      {/* Featured Green Band Skeleton */}
      <section className="py-12 sm:py-16 bg-[#164422]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-4">
          <div className="h-6 w-52 rounded-full bg-white/15" />
          <div className="h-8 w-3/4 max-w-xl rounded bg-white/20" />
          <div className="h-4 w-full max-w-2xl rounded bg-white/15" />
        </div>
      </section>

      {/* Schedule Grid Skeleton */}
      <section className="py-14 sm:py-20 bg-[#F4F8F5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-black/[0.08] h-56 space-y-3"
              >
                <div className="h-5 w-24 rounded-full bg-neutral-200/80" />
                <div className="h-6 w-4/5 rounded bg-neutral-200/80" />
                <div className="h-4 w-full rounded bg-neutral-200/70" />
                <div className="h-4 w-2/3 rounded bg-neutral-200/70" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function Events() {
  const { eventsData, isLoading } = useEventsPage();
  const [activeFilter, setActiveFilter] = useState('All');

  if (isLoading || !eventsData) {
    return <EventsPageSkeleton />;
  }

  const { banner, featuredEvent, schedule, events, enquiries } = eventsData;
  const filteredEvents = events.filter((ev) => {
    if (activeFilter === 'All') return true;
    return ev.status === activeFilter;
  });

  return (
    <>
      <EventsBanner banner={banner} />
      <EventsFilterStrip
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        visibleCount={filteredEvents.length}
      />
      <FeaturedEventSection
        featuredEvent={featuredEvent}
        isVisible={activeFilter !== 'Past Convening'}
      />
      <ProgrammeScheduleSection schedule={schedule} events={filteredEvents} />
      <EventsEnquiriesSection enquiries={enquiries} />
    </>
  );
}

export default Events;
