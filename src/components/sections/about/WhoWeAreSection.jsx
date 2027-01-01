import { motion, useReducedMotion } from 'framer-motion';

const factsListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const factItemVariants = {
  hidden: { opacity: 0, x: 18 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function WhoWeAreSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="who-we-are" className="py-14 sm:py-20 bg-white scroll-mt-[68px] lg:scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-4"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
            Who we are
          </h2>
          <div className="space-y-4 text-base text-neutral-700 leading-relaxed font-normal">
            <p>
              IPSO, the Innovative Pharmaceutical Services Organisation, is the national body for
              India’s contract research, development and manufacturing sector. Eleven of the
              country’s leading CRDMO companies founded it as an industry-led, not-for-profit
              association, and it was launched at BioAsia 2025 in Hyderabad.
            </p>
            <p>
              Indian CRDMO companies are trusted with some of the most valuable science in global
              drug development. The capability is already here. IPSO exists to build the
              institutional strength around it, through policy advocacy, talent and capability
              development, global representation and the conditions that allow the sector to compete
              and innovate. This work proceeds in partnership with Government, industry and
              academia.
            </p>
          </div>
        </motion.div>

        <motion.dl
          variants={shouldReduceMotion ? undefined : factsListVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          className="lg:col-span-5 border-t border-black/[0.08] divide-y divide-black/[0.08]"
        >
          <motion.div variants={shouldReduceMotion ? undefined : factItemVariants} className="py-3.5">
            <dt className="text-xs sm:text-sm text-neutral-500 font-technical">Registered under</dt>
            <dd className="text-sm sm:text-base font-semibold text-neutral-900 font-sans mt-0.5">
              Telangana Societies Registration Act, 2001
            </dd>
          </motion.div>

          <motion.div variants={shouldReduceMotion ? undefined : factItemVariants} className="py-3.5">
            <dt className="text-xs sm:text-sm text-neutral-500 font-technical">
              Registration number
            </dt>
            <dd className="text-sm sm:text-base font-semibold text-neutral-900 font-sans mt-0.5">
              1138 of 2025
            </dd>
          </motion.div>

          <motion.div variants={shouldReduceMotion ? undefined : factItemVariants} className="py-3.5">
            <dt className="text-xs sm:text-sm text-neutral-500 font-technical">Registered office</dt>
            <dd className="text-sm sm:text-base font-semibold text-neutral-900 font-sans mt-0.5">
              Genome Valley, Shameerpet, Hyderabad
            </dd>
          </motion.div>

          <motion.div variants={shouldReduceMotion ? undefined : factItemVariants} className="py-3.5">
            <dt className="text-xs sm:text-sm text-neutral-500 font-technical">Founding members</dt>
            <dd className="text-sm sm:text-base font-semibold text-neutral-900 font-sans mt-0.5">
              Eleven CRDMO companies
            </dd>
          </motion.div>
        </motion.dl>
      </div>
    </section>
  );
}

export default WhoWeAreSection;
