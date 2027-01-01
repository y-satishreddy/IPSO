import { motion, useReducedMotion } from 'framer-motion';

export function OurStorySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="our-story" className="py-14 sm:py-20 bg-[#164422] text-white scroll-mt-[68px] lg:scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 text-2xl sm:text-3xl font-semibold tracking-tight text-white font-sans leading-snug"
        >
          Indian CRDMO has reached the point where capability is established. The question now is
          how far that capability can travel.
        </motion.h2>

        <div className="lg:col-span-6 space-y-4 text-base text-[#D4E8D9] leading-relaxed font-normal">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            Across laboratories, development programmes and manufacturing plants, Indian companies
            are solving harder problems for global pharmaceutical customers than they were a decade
            ago. The sector has built scientific depth, and the operating maturity to be trusted with
            work that gets repeated.
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            But the strength of a sector is also decided by the conditions around it. IPSO was
            formed by companies that understand the science, the investment and the operating
            realities, to take those realities into the rooms where the sector’s future is decided.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default OurStorySection;
