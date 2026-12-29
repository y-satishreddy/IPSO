import { motion, useReducedMotion } from "framer-motion";

const govRowsVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const govRowVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export function GovernanceSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="governance"
      className="py-14 sm:py-20 bg-white border-b border-black/[0.08] scroll-mt-[68px] lg:scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: "-60px 0px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-4"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
            Governance
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
            <p>
              IPSO is registered under the Telangana Societies Registration Act,
              2001 (Reg. No. 1138 of 2025) and operates under its Memorandum of
              Association and Bye-Laws. It is governed by an Executive Committee
              drawn from its Core Members, which sets the association’s
              direction, approves its budget, policy positions and admission of
              new members, and meets regularly.
            </p>
            <p>
              IPSO’s governance policies - including a Code of Conduct, a
              Conflict of Interest Policy and competition-law safeguards -
              protect its not-for-profit, public-interest character and ensure
              neutrality among members.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: "-60px 0px" }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 p-6 rounded-2xl bg-[#FAFAFA] border border-black/[0.08]"
        >
          <h3 className="text-lg font-semibold text-neutral-900 font-sans mb-3">
            How IPSO is run
          </h3>
          <motion.dl
            variants={shouldReduceMotion ? undefined : govRowsVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3, margin: "-50px 0px" }}
            className="divide-y divide-black/[0.08]"
          >
            <motion.div
              variants={shouldReduceMotion ? undefined : govRowVariants}
              className="py-3"
            >
              <dt className="text-xs text-neutral-500 font-technical">
                Executive Committee
              </dt>
              <dd className="text-sm font-semibold text-neutral-900 font-sans mt-0.5">
                One representative from each Core Member
              </dd>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : govRowVariants}
              className="py-3"
            >
              <dt className="text-xs text-neutral-500 font-technical">
                Office-bearers
              </dt>
              <dd className="text-sm font-semibold text-neutral-900 font-sans mt-0.5">
                Two Co-Presidents, Secretary, Treasurer
              </dd>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : govRowVariants}
              className="py-3"
            >
              <dt className="text-xs text-neutral-500 font-technical">
                Committees
              </dt>
              <dd className="text-sm font-semibold text-neutral-900 font-sans mt-0.5">
                Member-led committees and working groups
              </dd>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : govRowVariants}
              className="py-3"
            >
              <dt className="text-xs text-neutral-500 font-technical">
                Secretariat
              </dt>
              <dd className="text-sm font-semibold text-neutral-900 font-sans mt-0.5">
                Full-time, led by the Director
              </dd>
            </motion.div>
          </motion.dl>
        </motion.div>
      </div>
    </section>
  );
}

export default GovernanceSection;
