import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FEATURE_FLAGS } from '../../config/featureFlags.js';

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function FocusAreasSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="focus-areas"
      className="py-14 sm:py-20 bg-[#F4F3EF] border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              Our focus areas
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-technical mt-1.5">
              Five areas of work, each led by members.
            </p>
          </div>
          {FEATURE_FLAGS.showFocusAreasPage && (
            <Link
              to="/focus-areas"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer shrink-0 group"
            >
              <span>All focus areas</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          )}
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : gridVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5"
        >
          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex"
          >
            <Link
              to={
                FEATURE_FLAGS.showFocusAreasPage
                  ? '/focus-areas#policy-advocacy'
                  : '/insights#policy'
              }
              className="w-full p-5 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F]/40 hover:border-[#1E5F2F]/50 hover:border-t-[#1E5F2F] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <h3 className="text-base font-semibold text-neutral-900 font-sans group-hover:text-[#1E5F2F] transition-colors leading-snug">
                  Policy &amp; Advocacy
                </h3>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                  Shaping policy and regulation that enable innovation, investment and growth.
                </p>
              </div>
            </Link>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex"
          >
            <Link
              to={
                FEATURE_FLAGS.showFocusAreasPage
                  ? '/focus-areas#sector-competitiveness'
                  : '/insights#publications'
              }
              className="w-full p-5 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F]/40 hover:border-[#1E5F2F]/50 hover:border-t-[#1E5F2F] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <h3 className="text-base font-semibold text-neutral-900 font-sans group-hover:text-[#1E5F2F] transition-colors leading-snug">
                  Sector Competitiveness
                </h3>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                  Advancing quality, technology, operational excellence and ease of doing science.
                </p>
              </div>
            </Link>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex"
          >
            <Link
              to={
                FEATURE_FLAGS.showFocusAreasPage
                  ? '/focus-areas#talent-capability'
                  : '/membership#committees'
              }
              className="w-full p-5 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#F26522]/45 hover:border-[#F26522]/50 hover:border-t-[#F26522] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <h3 className="text-base font-semibold text-neutral-900 font-sans group-hover:text-[#C94A0F] transition-colors leading-snug">
                  Talent &amp; Capability Building
                </h3>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                  Deepening the talent base through industry–academia collaboration and skilling.
                </p>
              </div>
            </Link>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex"
          >
            <Link
              to={
                FEATURE_FLAGS.showFocusAreasPage
                  ? '/focus-areas#ecosystem-collaboration'
                  : '/about#ecosystem'
              }
              className="w-full p-5 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#F26522]/45 hover:border-[#F26522]/50 hover:border-t-[#F26522] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <h3 className="text-base font-semibold text-neutral-900 font-sans group-hover:text-[#C94A0F] transition-colors leading-snug">
                  Ecosystem Collaboration
                </h3>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                  Strengthening the local support base: supply chain, infrastructure and suppliers.
                </p>
              </div>
            </Link>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : cardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex sm:col-span-2 lg:col-span-1"
          >
            <Link
              to={
                FEATURE_FLAGS.showFocusAreasPage
                  ? '/focus-areas#global-engagement'
                  : '/insights#news'
              }
              className="w-full p-5 rounded-2xl bg-white border border-black/[0.08] border-t-2 border-t-[#1E5F2F]/40 hover:border-[#1E5F2F]/50 hover:border-t-[#1E5F2F] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <h3 className="text-base font-semibold text-neutral-900 font-sans group-hover:text-[#1E5F2F] transition-colors leading-snug">
                  Global Engagement
                </h3>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-2.5">
                  Positioning India as a trusted destination for pharmaceutical research, development and manufacturing.
                </p>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default FocusAreasSection;
