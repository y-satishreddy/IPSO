import { motion, useReducedMotion } from 'framer-motion';

const committeesGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const committeeCardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

export function CommitteesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="committees" className="py-14 sm:py-20 bg-[#F4F3EF] scroll-mt-[68px] lg:scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-8 space-y-2"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
            Committees
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-technical">
            IPSO’s work is carried out through member-led committees. Members contribute through
            the committees relevant to them.
          </p>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : committeesGridVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          <motion.div
            variants={shouldReduceMotion ? undefined : committeeCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F]/60 hover:border-t-[#1E5F2F] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col space-y-2"
          >
            <h3 className="text-lg font-semibold text-neutral-900 font-sans leading-snug">
              HR Committee
            </h3>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              Talent, skilling and industry–academia links for the sector.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : committeeCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#F26522]/60 hover:border-t-[#F26522] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col space-y-2"
          >
            <h3 className="text-lg font-semibold text-neutral-900 font-sans leading-snug">
              Supply Chain Committee
            </h3>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              Imports, materials and the local supplier base.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : committeeCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F]/60 hover:border-t-[#1E5F2F] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col space-y-2"
          >
            <h3 className="text-lg font-semibold text-neutral-900 font-sans leading-snug">
              Government Committee
            </h3>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              Coordinating the sector’s engagement with Government.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : committeeCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F]/60 hover:border-t-[#1E5F2F] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col space-y-2"
          >
            <h3 className="text-lg font-semibold text-neutral-900 font-sans leading-snug">
              Working Group on the CRDMO Regulatory Framework
            </h3>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              Regulatory leaders from member companies, chaired by Manni Kantipudi.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default CommitteesSection;
