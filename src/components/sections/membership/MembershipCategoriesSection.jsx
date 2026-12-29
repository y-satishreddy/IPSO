import { motion, useReducedMotion } from 'framer-motion';
import { Mail } from 'lucide-react';

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export function MembershipCategoriesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="categories" className="py-14 sm:py-20 bg-white scroll-mt-[68px] lg:scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-6"
        >
          Two membership categories
        </motion.h2>

        {/* Responsive comparison table */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-black/[0.08] bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
        >
          <table className="w-full border-collapse text-sm sm:text-base">
            <thead className="hidden sm:table-header-group bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
              <tr>
                <th className="text-left py-3.5 px-6 text-xs sm:text-sm font-semibold text-[#1E5F2F] font-technical w-48">
                  Category
                </th>
                <th className="text-left py-3.5 px-5 text-xs sm:text-sm font-semibold text-neutral-700 font-technical">
                  Who it is for
                </th>
                <th className="text-left py-3.5 px-6 text-xs sm:text-sm font-semibold text-neutral-700 font-technical">
                  Rights
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.08]">
              <tr className="block sm:table-row p-5 sm:p-0 hover:bg-[#FAFAFA] transition-colors">
                <td className="block sm:table-cell pb-2 sm:py-5 sm:px-6 font-semibold text-neutral-900 font-sans align-top whitespace-nowrap">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#EAF3EC] text-[#1E5F2F] text-xs sm:text-sm font-semibold">
                    Core Member
                  </span>
                </td>
                <td className="block sm:table-cell py-1.5 sm:py-5 sm:px-5 text-neutral-700 font-technical align-top">
                  <span className="block sm:hidden text-xs font-semibold text-neutral-500 mb-0.5">
                    Who it is for
                  </span>
                  CRDMO companies that meet the financial and Indian-ownership criteria. The eleven
                  founders are Core Members.
                </td>
                <td className="block sm:table-cell pt-1.5 sm:py-5 sm:px-6 text-neutral-700 font-technical align-top">
                  <span className="block sm:hidden text-xs font-semibold text-neutral-500 mb-0.5">
                    Rights
                  </span>
                  Full voting rights; eligible for the Executive Committee
                </td>
              </tr>

              <tr className="block sm:table-row p-5 sm:p-0 hover:bg-[#FAFAFA] transition-colors">
                <td className="block sm:table-cell pb-2 sm:py-5 sm:px-6 font-semibold text-neutral-900 font-sans align-top whitespace-nowrap">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#EAF3EC] text-[#1E5F2F] text-xs sm:text-sm font-semibold">
                    Associate Member
                  </span>
                </td>
                <td className="block sm:table-cell py-1.5 sm:py-5 sm:px-5 text-neutral-700 font-technical align-top">
                  <span className="block sm:hidden text-xs font-semibold text-neutral-500 mb-0.5">
                    Who it is for
                  </span>
                  CRDMO-sector organisations that support IPSO’s objectives but do not meet the
                  Core criteria
                </td>
                <td className="block sm:table-cell pt-1.5 sm:py-5 sm:px-6 text-neutral-700 font-technical align-top">
                  <span className="block sm:hidden text-xs font-semibold text-neutral-500 mb-0.5">
                    Rights
                  </span>
                  Voting rights where drawn from the CRDMO industry; not eligible for the Executive
                  Committee
                </td>
              </tr>
            </tbody>
          </table>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-3"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 font-sans">
              Core Member eligibility
            </h3>
            <motion.ul
              variants={shouldReduceMotion ? undefined : listVariants}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3, margin: '-50px 0px' }}
              className="list-disc pl-5 space-y-2 text-sm sm:text-base text-neutral-700 font-technical leading-relaxed"
            >
              <motion.li variants={shouldReduceMotion ? undefined : listItemVariants}>
                At least 50% of annual revenue from CRDMO operations, or a minimum ₹100 crore CRDMO
                turnover in the preceding year
              </motion.li>
              <motion.li variants={shouldReduceMotion ? undefined : listItemVariants}>
                Owned and controlled within India
              </motion.li>
              <motion.li variants={shouldReduceMotion ? undefined : listItemVariants}>
                A public or private company registered and operating in India
              </motion.li>
              <motion.li variants={shouldReduceMotion ? undefined : listItemVariants}>
                Disclosure of the motivation for joining
              </motion.li>
            </motion.ul>
            <p className="text-xs sm:text-sm text-neutral-500 font-technical pt-1">
              Admission is by a vote of existing Core Members (51% or more), with the final approval
              of both Co-Presidents.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 p-6 rounded-2xl bg-[#FAFAFA] border border-black/[0.08] space-y-3"
          >
            <h3 className="text-lg font-semibold text-neutral-900 font-sans">Documents</h3>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              Fees and the full application process are set out in the Membership &amp; Fee Schedule
              (Edition 2026–27).
            </p>
            <div className="pt-1 flex flex-wrap gap-2.5">
              <a
                href="mailto:director@ipso.in?subject=Request%20Membership%20%26%20Fee%20Schedule%20and%20Form%20A"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1E5F2F] text-[#1E5F2F] hover:bg-[#EAF3EC] text-xs sm:text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Request Fee Schedule &amp; Form A</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default MembershipCategoriesSection;
