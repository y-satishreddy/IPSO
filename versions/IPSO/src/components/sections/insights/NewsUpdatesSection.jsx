import { motion, useReducedMotion } from 'framer-motion';
import { useLatestUpdates } from '../../../hooks/useLatestUpdates.js';

function NewsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading news and updates" className="animate-pulse space-y-6">
      <div className="h-8 w-48 rounded-lg bg-neutral-200/80" />
      <div className="space-y-4">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] space-y-2.5"
          >
            <div className="h-3.5 w-28 rounded bg-neutral-200/80" />
            <div className="h-5 w-2/3 rounded bg-neutral-200/80" />
            <div className="h-4 w-full rounded bg-neutral-200/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function NewsUpdatesSection() {
  const { updatesData, isLoading } = useLatestUpdates();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="news"
      className="py-14 sm:py-20 bg-white border-b border-black/[0.08] scroll-mt-[68px] lg:scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {isLoading || !updatesData ? (
          <NewsSkeleton />
        ) : (
          <>
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-6"
            >
              News &amp; updates
            </motion.h2>

            <div className="space-y-4">
              {updatesData.items.map((item, idx) => (
                <motion.article
                  key={item.id}
                  id={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2, margin: '-50px 0px' }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.07, 0.21),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-6 rounded-2xl bg-white border border-black/[0.08] hover:border-[#1E5F2F]/40 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-all duration-200 scroll-mt-24"
                >
                  <div className="text-xs font-semibold text-[#B83F0A] font-technical mb-1.5">
                    {item.date}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 font-sans">{item.title}</h3>
                  <p className="text-sm sm:text-base text-neutral-600 font-technical leading-relaxed mt-2">
                    {item.summary}
                  </p>
                </motion.article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default NewsUpdatesSection;
