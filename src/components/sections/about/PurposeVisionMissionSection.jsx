import { motion, useReducedMotion } from 'framer-motion';

const cardsGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const valuesGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.18,
    },
  },
};

const valueItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function PurposeVisionMissionSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="purpose"
      className="py-14 sm:py-20 bg-[#F4F8F5] border-b border-[#1E5F2F]/15 scroll-mt-[68px] lg:scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-7"
        >
          Purpose, Vision &amp; Mission
        </motion.h2>

        <motion.div
          variants={shouldReduceMotion ? undefined : cardsGridVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#F26522]/60 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-200 space-y-2.5"
          >
            <h3 className="text-lg font-semibold text-[#1E5F2F] font-sans">Purpose</h3>
            <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-technical">
              To provide a credible collective voice for India’s CRDMO industry and strengthen its
              contribution to global pharmaceutical research, development and manufacturing.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F]/60 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-200 space-y-2.5"
          >
            <h3 className="text-lg font-semibold text-[#1E5F2F] font-sans">Vision</h3>
            <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-technical">
              A globally trusted, innovation-led Indian CRDMO industry, with the potential to reach
              USD 22–25 billion by 2035 and emerge as a national strength in science, advanced
              manufacturing and economic growth.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#72B164] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-200 space-y-2.5"
          >
            <h3 className="text-lg font-semibold text-[#1E5F2F] font-sans">Mission</h3>
            <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-technical">
              To represent India’s CRDMO industry, shape enabling policy, advance scientific and
              operational excellence, build industry-ready talent, and foster collaboration across
              industry, Government and academia.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : valuesGridVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25, margin: '-50px 0px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-8"
        >
          <motion.div
            variants={shouldReduceMotion ? undefined : valueItemVariants}
            className="border-t-2 border-black/[0.1] pt-3.5"
          >
            <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
              Earned authority
            </b>
            <span className="text-sm text-neutral-600 font-technical leading-relaxed">
              Positions grounded in operating experience.
            </span>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : valueItemVariants}
            className="border-t-2 border-black/[0.1] pt-3.5"
          >
            <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
              Innovation with value
            </b>
            <span className="text-sm text-neutral-600 font-technical leading-relaxed">
              Innovation that strengthens customer outcomes and competitiveness.
            </span>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : valueItemVariants}
            className="border-t-2 border-black/[0.1] pt-3.5"
          >
            <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
              Shared responsibility
            </b>
            <span className="text-sm text-neutral-600 font-technical leading-relaxed">
              Collective strength for the whole sector, not any single member.
            </span>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : valueItemVariants}
            className="border-t-2 border-black/[0.1] pt-3.5"
          >
            <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
              Responsible growth
            </b>
            <span className="text-sm text-neutral-600 font-technical leading-relaxed">
              Greener, resource-conscious practice.
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default PurposeVisionMissionSection;
