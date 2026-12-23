import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { assetUrl } from '../../utils/assetUrl.js';

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function FoundingMembersStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-14 sm:py-20 bg-[#F4F8F5] border-y border-[#1E5F2F]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 font-sans mb-6 sm:mb-7"
        >
          Founded by India’s leading CRDMO companies
        </motion.h2>

        <motion.ul
          variants={shouldReduceMotion ? undefined : listVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          className="flex flex-wrap justify-center gap-3 sm:gap-3.5 mb-8 max-w-5xl mx-auto"
        >
          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="Anthem Biosciences"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/anthem.png')}
                alt="Anthem Biosciences"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="Aragen Life Sciences"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/aragen.svg')}
                alt="Aragen Life Sciences"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="Aurigene Pharmaceutical Services"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/aurigene.png')}
                alt="Aurigene Pharmaceutical Services"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="Jubilant Biosys"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/jubilant.png')}
                alt="Jubilant Biosys"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="Laxai Life Sciences"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/laxai.png')}
                alt="Laxai Life Sciences"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="Neuland Laboratories"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/neuland.svg')}
                alt="Neuland Laboratories"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="o2h discovery"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/o2h.svg')}
                alt="o2h discovery"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="Piramal Pharma Solutions"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/piramal.svg')}
                alt="Piramal Pharma Solutions"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="Sai Life Sciences"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/sai.png')}
                alt="Sai Life Sciences"
                className="w-auto max-w-none object-contain h-[18px] sm:h-[21px]"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="Syngene International"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/syngene.svg')}
                alt="Syngene International"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>

          <motion.li variants={shouldReduceMotion ? undefined : itemVariants}>
            <Link
              to="/membership#our-members"
              title="TCG Lifesciences"
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-full bg-white border border-[#1E5F2F]/15 hover:border-[#1E5F2F] hover:-translate-y-0.5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] inline-flex items-center justify-center"
            >
              <img
                src={assetUrl('/member-logos/tcg.png')}
                alt="TCG Lifesciences"
                className="w-auto max-w-none object-contain h-6 sm:h-7"
              />
            </Link>
          </motion.li>
        </motion.ul>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to="/membership#our-members"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E5F2F] hover:text-[#B83F0A] transition-colors cursor-pointer"
          >
            <span>View all members</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default FoundingMembersStrip;
