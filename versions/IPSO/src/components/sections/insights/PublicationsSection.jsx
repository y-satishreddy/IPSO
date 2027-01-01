import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';
import { usePublications } from '../../../hooks/usePublications.js';

function PublicationsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading publications" className="animate-pulse space-y-6">
      <div className="h-8 w-44 rounded-lg bg-neutral-200/80" />
      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="h-6 w-36 rounded-full bg-neutral-200/80" />
          <div className="h-7 w-3/4 rounded bg-neutral-200/80" />
          <div className="h-4 w-full rounded bg-neutral-200/70" />
          <div className="h-4 w-5/6 rounded bg-neutral-200/70" />
        </div>
        <div className="lg:col-span-4 flex lg:justify-end">
          <div className="h-11 w-full sm:w-52 rounded-xl bg-neutral-200/80" />
        </div>
      </div>
    </div>
  );
}

export function PublicationsSection() {
  const { publicationsData, isLoading } = usePublications();
  const [activeDownloadId, setActiveDownloadId] = useState(null);
  const timerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleDownload = (item) => {
    setActiveDownloadId(item.id);
    window.open(item.ctaUrl, '_blank', 'noopener,noreferrer');
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setActiveDownloadId(null);
    }, 3000);
  };

  return (
    <section id="publications" className="bg-white py-14 sm:py-20 scroll-mt-[68px] lg:scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {isLoading || !publicationsData ? (
          <PublicationsSkeleton />
        ) : (
          <>
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-6"
            >
              {publicationsData.heading}
            </motion.h2>

            <div className="space-y-5">
              {publicationsData.items.map((item, idx) => {
                const isOpening = activeDownloadId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(idx * 0.08, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08] border-l-4 border-l-[#1E5F2F] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)] transition-shadow duration-200 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                  >
                    <div className="lg:col-span-8 space-y-2.5">
                      <span className="inline-block text-xs font-semibold text-[#1E5F2F] bg-[#EAF3EC] px-3 py-1 rounded-full font-technical">
                        {item.badge}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 font-sans leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-neutral-600 font-technical leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="lg:col-span-4 flex lg:justify-end">
                      <button
                        type="button"
                        onClick={() => handleDownload(item)}
                        className="w-full sm:w-auto h-11 px-5 rounded-xl bg-[#1E5F2F] hover:bg-[#174A22] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Download className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>{isOpening ? 'Opening PDF...' : item.ctaText}</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default PublicationsSection;
