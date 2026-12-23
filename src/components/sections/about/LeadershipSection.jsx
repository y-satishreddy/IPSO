import { motion, useReducedMotion } from 'framer-motion';
import { useLeadership } from '../../../hooks/useLeadership.js';

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.1,
    },
  },
};

const personVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

function LeadershipSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading leadership" className="animate-pulse">
      <div className="max-w-3xl mb-8 space-y-2.5">
        <div className="h-8 w-44 rounded-lg bg-neutral-200/80" />
        <div className="h-5 w-full max-w-xl rounded bg-neutral-200/70" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
        {[0, 1, 2, 3, 4].map((idx) => (
          <div key={idx} className="space-y-3">
            <div className="h-5 w-28 rounded-full bg-neutral-200/80" />
            <div className="aspect-[4/5] rounded-xl bg-neutral-200/70" />
            <div className="h-4 w-3/4 rounded bg-neutral-200/80" />
            <div className="h-3.5 w-1/2 rounded bg-neutral-200/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function LeadershipSection() {
  const { leadershipData, isLoading } = useLeadership();
  const shouldReduceMotion = useReducedMotion();

  const allPeople = leadershipData
    ? [
        ...leadershipData.leadership.map((m) => ({ ...m, isSecretariat: false })),
        ...leadershipData.secretariat.map((m) => ({ ...m, isSecretariat: true })),
      ]
    : [];

  return (
    <section
      id="leadership"
      className="py-14 sm:py-20 bg-[#F4F3EF] border-b border-black/[0.08] scroll-mt-44 lg:scroll-mt-36"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {isLoading || !leadershipData ? (
          <LeadershipSkeleton />
        ) : (
          <>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl mb-8 space-y-2"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
                {leadershipData.heading}
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 font-technical">
                {leadershipData.subheading}
              </p>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : gridVariants}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5"
            >
              {allPeople.map((person) => (
                <motion.div
                  key={`${person.name}-${person.role}`}
                  variants={shouldReduceMotion ? undefined : personVariants}
                  className={`relative flex flex-col ${
                    person.isSecretariat
                      ? "lg:before:content-[''] lg:before:absolute lg:before:-left-2.5 lg:before:top-0 lg:before:bottom-0 lg:before:w-px lg:before:bg-black/10"
                      : ''
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2.5 font-technical ${
                        person.isSecretariat
                          ? 'bg-[#FDF5F0] text-[#B83F0A] border border-[#FBC8B4]/70'
                          : 'bg-[#EAF3EC] text-[#1E5F2F]'
                      }`}
                    >
                      {person.isSecretariat ? 'Secretariat' : 'Executive Committee'}
                    </span>
                  </div>

                  <div
                    className={`aspect-[4/5] rounded-xl mb-3 flex items-center justify-center overflow-hidden ${
                      person.isSecretariat
                        ? 'bg-gradient-to-br from-[#FDF5F0] to-[#FBC8B4]/35 text-[#B83F0A]'
                        : 'bg-gradient-to-br from-[#EAF3EC] to-[#D4E8D9] text-[#1E5F2F]'
                    }`}
                    aria-hidden={!person.image}
                  >
                    {person.image ? (
                      <img
                        src={person.image}
                        alt={person.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl sm:text-3xl font-bold font-sans tracking-tight">
                        {person.initials}
                      </span>
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <div className="text-sm sm:text-base font-semibold text-neutral-900 font-sans">
                      {person.name}
                    </div>
                    <div
                      className={`text-xs sm:text-sm font-semibold font-technical ${
                        person.isSecretariat ? 'text-[#B83F0A]' : 'text-[#1E5F2F]'
                      }`}
                    >
                      {person.role}
                    </div>
                    <div className="text-xs sm:text-sm text-neutral-600 font-technical">
                      {person.company}
                    </div>
                    {person.email && (
                      <a
                        href={`mailto:${person.email}`}
                        className="inline-block text-xs sm:text-sm text-[#1E5F2F] hover:underline font-technical pt-0.5"
                      >
                        {person.email}
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}

export default LeadershipSection;
