import { motion, useReducedMotion } from 'framer-motion';
import { useEcosystem } from '../../../hooks/useEcosystem.js';

const metricsGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const metricCardVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

function EcosystemSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading CRDMO ecosystem"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start animate-pulse"
    >
      <div className="lg:col-span-6 space-y-4">
        <div className="h-8 w-64 rounded-lg bg-[#FBC8B4]/50" />
        <div className="h-5 w-full rounded bg-[#FBC8B4]/40" />
        <div className="h-5 w-11/12 rounded bg-[#FBC8B4]/40" />
        <div className="h-5 w-full rounded bg-[#FBC8B4]/35" />
      </div>

      <div className="lg:col-span-6 grid grid-cols-2 gap-4">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="h-28 rounded-2xl bg-white border border-[#FBC8B4]/50" />
        ))}
      </div>
    </div>
  );
}

export function EcosystemSection() {
  const { ecosystemData, isLoading } = useEcosystem();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="ecosystem" className="py-14 sm:py-20 bg-[#FDF5F0] scroll-mt-[68px] lg:scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {isLoading || !ecosystemData ? (
          <EcosystemSkeleton />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-4"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
                {ecosystemData.heading}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                {ecosystemData.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : metricsGridVariants}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
              className="lg:col-span-6 grid grid-cols-2 gap-4"
            >
              {ecosystemData.metrics.map((metric) => (
                <motion.div
                  key={metric.label}
                  variants={shouldReduceMotion ? undefined : metricCardVariants}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow duration-200"
                >
                  <div
                    className={`text-2xl sm:text-3xl font-bold font-sans tracking-tight ${
                      metric.accent === 'orange' ? 'text-[#B83F0A]' : 'text-[#1E5F2F]'
                    }`}
                  >
                    {metric.value}
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 font-technical mt-1.5">
                    {metric.label}
                  </p>
                </motion.div>
              ))}

              <p className="col-span-2 text-xs text-neutral-500 font-technical mt-1">
                {ecosystemData.source}
              </p>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

export default EcosystemSection;
