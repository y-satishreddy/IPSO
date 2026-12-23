import { motion, useReducedMotion } from 'framer-motion';

export function EventsFilterStrip({ activeFilter, onFilterChange, visibleCount }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Filter events"
      className="sticky top-[68px] lg:top-[72px] z-30 bg-white/[0.98] backdrop-blur-md border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-pressed={activeFilter === 'All'}
            onClick={() => onFilterChange('All')}
            className={`relative min-h-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border shadow-none transition-colors font-technical cursor-pointer whitespace-nowrap ${
              activeFilter === 'All'
                ? 'bg-[#EAF3EC] text-[#1E5F2F] border-[#1E5F2F]'
                : 'bg-white text-neutral-600 border-black/10 hover:bg-[#F4F8F5] hover:text-[#1E5F2F] hover:border-[#1E5F2F]/50'
            }`}
          >
            {activeFilter === 'All' && !shouldReduceMotion && (
              <motion.span
                layoutId="events-filter-indicator"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-full bg-[#EAF3EC] -z-10"
                aria-hidden="true"
              />
            )}
            All events
          </button>

          <button
            type="button"
            aria-pressed={activeFilter === 'Upcoming'}
            onClick={() => onFilterChange('Upcoming')}
            className={`relative min-h-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border shadow-none transition-colors font-technical cursor-pointer whitespace-nowrap ${
              activeFilter === 'Upcoming'
                ? 'bg-[#EAF3EC] text-[#1E5F2F] border-[#1E5F2F]'
                : 'bg-white text-neutral-600 border-black/10 hover:bg-[#F4F8F5] hover:text-[#1E5F2F] hover:border-[#1E5F2F]/50'
            }`}
          >
            {activeFilter === 'Upcoming' && !shouldReduceMotion && (
              <motion.span
                layoutId="events-filter-indicator"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-full bg-[#EAF3EC] -z-10"
                aria-hidden="true"
              />
            )}
            Upcoming
          </button>

          <button
            type="button"
            aria-pressed={activeFilter === 'Past Convening'}
            onClick={() => onFilterChange('Past Convening')}
            className={`relative min-h-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border shadow-none transition-colors font-technical cursor-pointer whitespace-nowrap ${
              activeFilter === 'Past Convening'
                ? 'bg-[#EAF3EC] text-[#1E5F2F] border-[#1E5F2F]'
                : 'bg-white text-neutral-600 border-black/10 hover:bg-[#F4F8F5] hover:text-[#1E5F2F] hover:border-[#1E5F2F]/50'
            }`}
          >
            {activeFilter === 'Past Convening' && !shouldReduceMotion && (
              <motion.span
                layoutId="events-filter-indicator"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-full bg-[#EAF3EC] -z-10"
                aria-hidden="true"
              />
            )}
            Past convenings
          </button>
        </div>

        <span className="hidden md:inline-block text-xs text-neutral-500 font-technical shrink-0">
          Showing {visibleCount} {visibleCount === 1 ? 'event' : 'events'}
        </span>
      </div>
    </nav>
  );
}

export default EventsFilterStrip;
