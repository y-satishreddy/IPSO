import { motion, useReducedMotion } from 'framer-motion';
import { assetUrl } from '../../../utils/assetUrl.js';

const membersGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const memberCardVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function OurMembersSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="our-members" className="py-14 sm:py-20 bg-[#164422] text-white scroll-mt-36">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-8 space-y-2"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white font-sans">
            Our members
          </h2>
          <p className="text-sm sm:text-base text-[#D4E8D9] font-technical">
            IPSO was founded by eleven of India’s leading CRDMO companies.
          </p>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : membersGridVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2, margin: '-60px 0px' }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4"
        >
          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.anthembio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/anthem.png')}
                alt="Anthem Biosciences"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              Anthem Biosciences
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.aragen.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/aragen.svg')}
                alt="Aragen Life Sciences"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              Aragen Life Sciences
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.aurigeneservices.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/aurigene.png')}
                alt="Aurigene Pharmaceutical Services"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              Aurigene Pharmaceutical Services
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.jubilantbiosys.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/jubilant.png')}
                alt="Jubilant Biosys"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              Jubilant Biosys
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.laxai.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/laxai.png')}
                alt="Laxai Life Sciences"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              Laxai Life Sciences
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.neulandlabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/neuland.svg')}
                alt="Neuland Laboratories"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              Neuland Laboratories
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://o2hdiscovery.co"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/o2h.svg')}
                alt="o2h discovery"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              o2h discovery
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.piramalpharmasolutions.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/piramal.svg')}
                alt="Piramal Pharma Solutions"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              Piramal Pharma Solutions
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.sailife.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/sai.png')}
                alt="Sai Life Sciences"
                loading="lazy"
                className="max-w-full w-auto object-contain h-6 sm:h-[26px]"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              Sai Life Sciences
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.syngeneintl.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/syngene.svg')}
                alt="Syngene International"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              Syngene International
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>

          <motion.a
            variants={shouldReduceMotion ? undefined : memberCardVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            href="https://www.tcgls.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
          >
            <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
              <img
                src={assetUrl('/member-logos/tcg.png')}
                alt="TCG Lifesciences"
                loading="lazy"
                className="max-w-full w-auto object-contain h-8 sm:h-9"
              />
            </div>
            <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
              TCG Lifesciences
            </b>
            <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
              Founding member · Core
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default OurMembersSection;
