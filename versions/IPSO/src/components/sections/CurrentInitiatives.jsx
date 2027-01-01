import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCurrentInitiatives } from '../../hooks/useCurrentInitiatives.js';
import { useCardSlider } from '../../hooks/useCardSlider.js';

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 28 : -28,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -28 : 28,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  }),
};

function CurrentInitiativesSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading current initiatives" className="animate-pulse">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3">
        <div className="space-y-2">
          <div className="h-8 w-56 rounded-lg bg-neutral-200/80" />
          <div className="h-5 w-72 rounded bg-neutral-200/70" />
        </div>
        <div className="h-5 w-36 rounded bg-neutral-200/70" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        <div className="h-56 rounded-2xl bg-neutral-100 border border-black/[0.06]" />
        <div className="h-56 rounded-2xl bg-neutral-100 border border-black/[0.06]" />
        <div className="hidden md:block h-56 rounded-2xl bg-neutral-100 border border-black/[0.06]" />
      </div>
    </div>
  );
}

export function CurrentInitiatives() {
  const { sectionData, isLoading } = useCurrentInitiatives();
  const [isPaused, setIsPaused] = useState(false);

  const items = sectionData?.items ?? [];
  const {
    cardsPerSlide,
    slides,
    totalSlides,
    safeSlideIndex,
    currentCards,
    direction,
    shouldReduceMotion,
    goToSlide,
    handleDragEnd,
  } = useCardSlider(items, {
    autoPlayMs: 3000,
    isPaused: isPaused || isLoading || !sectionData,
  });

  return (
    <section
      className="py-14 sm:py-20 bg-white border-b border-black/[0.08]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {isLoading || !sectionData ? (
          <CurrentInitiativesSkeleton />
        ) : (
          <>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
                  {sectionData.heading}
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 font-technical mt-1.5">
                  {sectionData.subheading}
                </p>
              </div>
              <Link
                to={sectionData.ctaLink}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer shrink-0"
              >
                <span>{sectionData.ctaText}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Responsive Slider Track: 2 stacked vertically on mobile, 3 columns on md+ (auto-scrolls every 3s) */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${cardsPerSlide}-${safeSlideIndex}`}
                  custom={direction}
                  variants={shouldReduceMotion ? undefined : slideVariants}
                  initial={shouldReduceMotion ? false : 'enter'}
                  animate="center"
                  exit={shouldReduceMotion ? undefined : 'exit'}
                  drag={totalSlides > 1 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
                >
                  {currentCards.map((item) => (
                    <article
                      key={item.id}
                      className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col items-start"
                    >
                      <span className="inline-block text-xs font-semibold text-[#1E5F2F] bg-[#EAF3EC] px-3 py-1 rounded-full mb-3.5 font-technical">
                        {item.status}
                      </span>
                      <h3 className="text-lg font-semibold text-neutral-900 font-sans leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                        {item.summary}
                      </p>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {totalSlides > 1 && (
              <div className="mt-6 sm:mt-8 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2" role="tablist" aria-label="Initiatives slides">
                  {slides.map((_, idx) => {
                    const isActive = idx === safeSlideIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Go to slide ${idx + 1}`}
                        onClick={() => goToSlide(idx)}
                        className={`min-h-0 h-2.5 p-0 border-0 shadow-none rounded-full transition-all duration-200 ${
                          isActive
                            ? 'w-7 bg-[#1E5F2F] hover:bg-[#1E5F2F]'
                            : 'w-2.5 bg-neutral-300 hover:bg-[#72B164]'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-neutral-500 font-technical tabular-nums mr-1">
                    {String(safeSlideIndex + 1).padStart(2, '0')} /{' '}
                    {String(totalSlides).padStart(2, '0')}
                  </span>

                  <button
                    type="button"
                    onClick={() => goToSlide(safeSlideIndex - 1)}
                    aria-label="Previous initiatives"
                    className="min-h-0 h-10 w-10 p-0 rounded-full bg-white hover:bg-[#F4F8F5] text-neutral-700 hover:text-[#1E5F2F] border border-black/10 hover:border-[#1E5F2F]/40 shadow-xs"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => goToSlide(safeSlideIndex + 1)}
                    aria-label="Next initiatives"
                    className="min-h-0 h-10 w-10 p-0 rounded-full bg-white hover:bg-[#F4F8F5] text-neutral-700 hover:text-[#1E5F2F] border border-black/10 hover:border-[#1E5F2F]/40 shadow-xs"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default CurrentInitiatives;
