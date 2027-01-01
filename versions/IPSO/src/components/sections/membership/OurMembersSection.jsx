import { motion, useReducedMotion } from 'framer-motion';
import { FOUNDING_MEMBERS } from '../../../data/foundingMembers.js';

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
    <section id="our-members" className="py-14 sm:py-20 bg-[#164422] text-white scroll-mt-[68px] lg:scroll-mt-[72px]">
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
          {FOUNDING_MEMBERS.map((member) => (
            <motion.a
              key={member.id}
              variants={shouldReduceMotion ? undefined : memberCardVariants}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              href={member.href}
              target="_blank"
              rel="noopener noreferrer"
              className="h-full p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] transition-colors flex flex-col items-center text-center gap-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
            >
              <div className="h-16 sm:h-20 w-full shrink-0 rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center">
                <img
                  src={member.logo}
                  alt={member.name}
                  loading="lazy"
                  className={`max-w-full w-auto object-contain ${member.logoHeightClass}`}
                />
              </div>

              <div className="flex-1 w-full flex flex-col items-center justify-center gap-1">
                <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
                  {member.name}
                </b>
                <span className="text-xs text-neutral-500 font-technical leading-tight">
                  {member.role}
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default OurMembersSection;
