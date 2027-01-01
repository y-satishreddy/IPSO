import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useMediaCoverage } from '../../../hooks/useMediaCoverage.js';

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

function MediaSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading media coverage" className="animate-pulse">
      <div className="max-w-3xl mb-8 space-y-2.5">
        <div className="h-8 w-52 rounded-lg bg-neutral-200/80" />
        <div className="h-5 w-full max-w-lg rounded bg-neutral-200/70" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-white border border-[#FBC8B4]/70 h-48 flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="h-3.5 w-28 rounded bg-neutral-200/80" />
              <div className="h-5 w-full rounded bg-neutral-200/80" />
              <div className="h-5 w-4/5 rounded bg-neutral-200/70" />
            </div>
            <div className="h-4 w-32 rounded bg-neutral-200/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function MediaCoverageSection() {
  const { mediaData, isLoading } = useMediaCoverage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="media" className="py-14 sm:py-20 bg-[#FDF5F0] scroll-mt-[68px] lg:scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {isLoading || !mediaData ? (
          <MediaSkeleton />
        ) : (
          <>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl mb-8 space-y-2"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
                {mediaData.heading}
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
                {mediaData.subheading}
              </p>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : gridVariants}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15, margin: '-60px 0px' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {mediaData.items.map((article) => (
                <motion.a
                  key={article.id}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={shouldReduceMotion ? undefined : cardVariants}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="p-6 rounded-2xl bg-white border border-[#FBC8B4]/70 hover:border-[#1E5F2F] transition-colors flex flex-col justify-between group cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-[#B83F0A] font-technical">
                      {article.outlet}
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-neutral-900 font-sans group-hover:text-[#1E5F2F] transition-colors leading-snug">
                      {article.headline}
                    </h3>
                  </div>

                  <div className="pt-4 mt-4 border-t border-black/[0.06] flex items-center justify-between text-xs sm:text-sm font-medium text-neutral-600 group-hover:text-[#1E5F2F] transition-colors font-technical">
                    <span>Read the article</span>
                    <ExternalLink
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}

export default MediaCoverageSection;
