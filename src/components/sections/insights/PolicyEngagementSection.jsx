import { motion, useReducedMotion } from 'framer-motion';

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function PolicyEngagementSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="policy"
      className="py-14 sm:py-20 bg-[#F4F8F5] border-y border-[#1E5F2F]/15 scroll-mt-[68px] lg:scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-8 space-y-2"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
            Policy engagement
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
            IPSO engages constructively with Government and regulators on the issues that shape the
            CRDMO operating environment, translating members’ practical experience into specific
            proposals. Our current areas of engagement:
          </p>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : gridVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-200 space-y-2"
          >
            <h3 className="text-lg font-semibold text-neutral-900 font-sans">
              CRDMO regulatory framework
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
              Recognition and a clear definition of the CRDMO sector, with regulation suited to
              research, development and manufacturing services.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#F26522] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-200 space-y-2"
          >
            <h3 className="text-lg font-semibold text-neutral-900 font-sans">
              Import of research and process materials
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
              Simpler, faster import routes for materials used in CRDMO research and manufacturing.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-200 space-y-2"
          >
            <h3 className="text-lg font-semibold text-neutral-900 font-sans">
              Environmental clearances
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
              Consent approaches that fit multi-product CRDMO facilities rather than single-product
              plants.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#F26522] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-200 space-y-2"
          >
            <h3 className="text-lg font-semibold text-neutral-900 font-sans">
              Ease of doing science
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-technical">
              Reducing the number and sequence of approvals that slow down research timelines.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default PolicyEngagementSection;
