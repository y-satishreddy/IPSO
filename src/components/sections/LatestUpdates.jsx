import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLatestUpdates } from '../../hooks/useLatestUpdates.js';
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

function LatestUpdatesSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading latest updates" className="animate-pulse">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3">
        <div className="h-8 w-48 rounded-lg bg-[#FBC8B4]/50" />
        <div className="h-5 w-24 rounded bg-[#FBC8B4]/40" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        <div className="h-60 rounded-2xl bg-white border border-[#FBC8B4]/50" />
        <div className="h-60 rounded-2xl bg-white border border-[#FBC8B4]/50" />
        <div className="hidden md:block h-60 rounded-2xl bg-white border border-[#FBC8B4]/50" />
      </div>
    </div>
  );
}

export function LatestUpdates() {
  const { updatesData, isLoading } = useLatestUpdates();
  const [isPaused, setIsPaused] = useState(false);

  const items = updatesData?.items ?? [];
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
    isPaused: isPaused || isLoading || !updatesData,
  });

  return (
    <section
      className="py-14 sm:py-20 bg-[#FDF5F0] border-t border-[#FBC8B4]/60"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {isLoading || !updatesData ? (
          <LatestUpdatesSkeleton />
        ) : (
          <>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
                {updatesData.heading}
              </h2>
              <Link
                to={updatesData.ctaLink}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer group"
              >
                <span>{updatesData.ctaText}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            {/* Responsive Slider Track: 2 stacked vertically on mobile, 3 columns on md+ */}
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
                      className="p-6 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#F26522]/45 hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-xs font-semibold text-[#B83F0A] font-technical mb-2">
                          {item.date}
                        </div>
                        <h3 className="text-lg font-semibold text-neutral-900 font-sans leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                          {item.summary}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-black/[0.06]">
                        <Link
                          to={item.link}
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer group"
                        >
                          <span>Read more</span>
                          <ChevronRight
                            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {totalSlides > 1 && (
              <div className="mt-6 sm:mt-8 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2" role="tablist" aria-label="Latest updates slides">
                  {slides.map((_, idx) => {
                    const isActive = idx === safeSlideIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Go to update slide ${idx + 1}`}
                        onClick={() => goToSlide(idx)}
                        className={`min-h-0 h-2.5 p-0 border-0 shadow-none rounded-full transition-all duration-200 ${
                          isActive
                            ? 'w-7 bg-[#B83F0A] hover:bg-[#B83F0A]'
                            : 'w-2.5 bg-[#FBC8B4] hover:bg-[#F58357]'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-neutral-600 font-technical tabular-nums mr-1">
                    {String(safeSlideIndex + 1).padStart(2, '0')} /{' '}
                    {String(totalSlides).padStart(2, '0')}
                  </span>

                  <button
                    type="button"
                    onClick={() => goToSlide(safeSlideIndex - 1)}
                    aria-label="Previous updates"
                    className="min-h-0 h-10 w-10 p-0 rounded-full bg-white hover:bg-[#FFF8F5] text-neutral-700 hover:text-[#B83F0A] border border-[#FBC8B4] hover:border-[#F26522]/60 shadow-xs"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => goToSlide(safeSlideIndex + 1)}
                    aria-label="Next updates"
                    className="min-h-0 h-10 w-10 p-0 rounded-full bg-white hover:bg-[#FFF8F5] text-neutral-700 hover:text-[#B83F0A] border border-[#FBC8B4] hover:border-[#F26522]/60 shadow-xs"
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

export default LatestUpdates;
