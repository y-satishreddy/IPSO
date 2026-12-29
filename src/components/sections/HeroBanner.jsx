import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useHeroBanner } from "../../hooks/useHeroBanner.js";
import { HeroPixelCanvas } from "../common/HeroPixelCanvas.jsx";

function HeroBannerSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading banner"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center animate-pulse"
    >
      <div className="lg:col-span-5 flex flex-col items-start w-full">
        <div className="h-9 sm:h-11 w-full rounded-lg bg-neutral-200/80" />
        <div className="mt-2 h-9 sm:h-11 w-4/5 rounded-lg bg-neutral-200/80" />
        <div className="mt-5 h-5 w-full rounded bg-neutral-200/70" />
        <div className="mt-2 h-5 w-5/6 rounded bg-neutral-200/70" />
        <div className="mt-6 h-4 w-full rounded bg-neutral-200/60" />
        <div className="mt-2 h-4 w-11/12 rounded bg-neutral-200/60" />
        <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="h-12 sm:h-11 w-full sm:w-44 rounded-lg bg-neutral-200/80" />
          <div className="h-12 sm:h-11 w-full sm:w-40 rounded-lg bg-neutral-200/70" />
        </div>
      </div>

      <div className="lg:col-span-7 w-full mt-2 sm:mt-0">
        <div className="rounded-2xl bg-neutral-200/80 border border-black/5 min-h-[380px] sm:aspect-[16/10] lg:aspect-auto lg:h-[460px] xl:h-[500px] 2xl:h-[540px]" />
      </div>
    </div>
  );
}

export function HeroBanner() {
  const { banner, isLoading } = useHeroBanner();
  const stages = banner?.stages ?? [];
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const safeIndex = activeStageIndex < stages.length ? activeStageIndex : 0;
  const activeHeroStage = stages[safeIndex];

  useEffect(() => {
    if (
      isLoading ||
      !banner ||
      isAutoplayPaused ||
      shouldReduceMotion ||
      stages.length <= 1
    ) {
      return;
    }

    const interval = 80;
    const step = (interval / 7000) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveStageIndex((curr) => (curr + 1) % stages.length);
          return 0;
        }
        return prev + step;
      });
    }, interval);

    return () => window.clearInterval(timer);
  }, [isLoading, banner, isAutoplayPaused, shouldReduceMotion, stages.length]);

  const handleStageSelect = (idx) => {
    setActiveStageIndex(idx);
    setProgress(0);
  };

  return (
    <section
      className="relative py-14 sm:py-20 min-h-[calc(100dvh-68px)] lg:min-h-[calc(100dvh-72px)] flex flex-col justify-center overflow-hidden"
      onMouseEnter={() => setIsAutoplayPaused(true)}
      onMouseLeave={() => setIsAutoplayPaused(false)}
      onFocus={() => setIsAutoplayPaused(true)}
      onBlur={() => setIsAutoplayPaused(false)}
    >
      <HeroPixelCanvas />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full relative z-10 my-auto">
        {isLoading || !banner ? (
          <HeroBannerSkeleton />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
            {/* Left Column */}
            <div className="lg:col-span-5 text-left flex flex-col items-start">
              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[28px] sm:text-[32px] lg:text-[34px] xl:text-[38px] font-semibold tracking-[-0.02em] text-neutral-900 leading-[1.2] [text-wrap:balance] font-sans"
              >
                {banner.headline}
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4 text-base sm:text-[17px] text-neutral-800 font-normal leading-[1.55] max-w-[46ch] font-sans"
              >
                {banner.subline}
              </motion.p>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 text-sm sm:text-[15px] text-neutral-600 leading-[1.6] font-normal max-w-[48ch] font-technical"
              >
                {banner.introParagraph}
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
              >
                <Link
                  to={banner.buttons.primaryLink}
                  className="w-full sm:w-auto h-12 sm:h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg text-sm font-medium bg-[#1E5F2F] text-white hover:bg-[#174A24] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] cursor-pointer group"
                >
                  <span>{banner.buttons.primary}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to={banner.buttons.secondaryLink}
                  className="w-full sm:w-auto h-12 sm:h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg text-sm font-medium bg-white text-neutral-900 hover:bg-[#FFF8F5] hover:text-[#C94A0F] border border-black/15 hover:border-[#F26522]/45 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] cursor-pointer"
                >
                  <span>{banner.buttons.secondary}</span>
                </Link>
              </motion.div>
            </div>

            {/* Right Column: Interactive Showcase Container */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-7 w-full mt-2 sm:mt-0"
            >
              <div className="relative overflow-hidden rounded-2xl bg-neutral-950 border border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.10)] flex flex-col justify-end min-h-[380px] sm:aspect-[16/10] lg:aspect-auto lg:h-[460px] xl:h-[500px] 2xl:h-[540px]">
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeHeroStage.id}
                      src={activeHeroStage.image}
                      alt={activeHeroStage.title}
                      decoding="async"
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover object-top"
                    />
                  </AnimatePresence>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </div>

                <div className="relative z-10 p-4 sm:p-6 lg:p-8 space-y-3 sm:space-y-4 text-white text-left">
                  <div className="flex items-baseline gap-3">
                    <span
                      className="text-xs font-medium font-technical tabular-nums transition-colors duration-300"
                      style={{ color: activeHeroStage.darkAccentColor }}
                    >
                      {activeHeroStage.num}
                    </span>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight text-white font-sans">
                      {activeHeroStage.title}
                    </h2>
                  </div>

                  {/* Mobile: full-width vertical list; Tablet/Desktop: 3-column bar */}
                  <div
                    role="tablist"
                    aria-label="CRDMO value chain stages"
                    className="p-1.5 bg-neutral-950/90 backdrop-blur-md rounded-xl border border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-1.5"
                  >
                    {stages.map((stg, idx) => {
                      const isActive = idx === safeIndex;
                      return (
                        <button
                          key={stg.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleStageSelect(idx)}
                          className={`relative min-h-[44px] sm:min-h-[40px] py-2 px-3 rounded-lg text-xs font-medium transition-colors duration-150 text-left sm:text-center overflow-hidden cursor-pointer border-0 shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            isActive
                              ? "bg-white hover:bg-white text-neutral-950"
                              : "text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10"
                          }`}
                        >
                          {isActive && !shouldReduceMotion && (
                            <div
                              className="absolute bottom-0 left-0 h-0.5"
                              style={{
                                width: `${progress}%`,
                                backgroundColor: stg.accentColor,
                              }}
                            />
                          )}
                          <span className="block tabular-nums">
                            <span
                              className={`${
                                isActive
                                  ? "text-neutral-500"
                                  : "text-neutral-400"
                              } mr-1.5`}
                            >
                              {stg.num}
                            </span>
                            {stg.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

export default HeroBanner;
