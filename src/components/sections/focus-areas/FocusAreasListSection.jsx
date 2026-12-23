import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const rowTransition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1],
};

export function FocusAreasListSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-14 sm:py-20 bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="divide-y divide-black/[0.08] bg-white rounded-2xl border border-black/[0.08] px-5 sm:px-8 shadow-sm">
          {/* 1. Policy & Advocacy */}
          <motion.div
            id="policy-advocacy"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25, margin: '-50px 0px' }}
            transition={rowTransition}
            className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start scroll-mt-36"
          >
            <div className="lg:col-span-3 space-y-2">
              <span className="inline-block text-xs font-semibold tracking-wider text-[#1E5F2F] font-technical">
                01
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 font-sans leading-snug">
                Policy &amp; Advocacy
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-1.5">
              <h3 className="text-xs font-semibold text-neutral-500 font-technical">The issue</h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                CRDMOs are regulated under rules written for companies that make and sell their own
                products, which do not fit a service business handling many client molecules.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <h3 className="text-xs font-semibold text-[#1E5F2F] font-technical">
                What IPSO is doing
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                The Working Group on the CRDMO Regulatory Framework, the member-wide Barrier
                Assessment, and engagement with the Department of Pharmaceuticals.
              </p>
              <Link
                to="/insights#policy"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors pt-1"
              >
                <span>Read more</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* 2. Sector Competitiveness */}
          <motion.div
            id="sector-competitiveness"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25, margin: '-50px 0px' }}
            transition={rowTransition}
            className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start scroll-mt-36"
          >
            <div className="lg:col-span-3 space-y-2">
              <span className="inline-block text-xs font-semibold tracking-wider text-[#1E5F2F] font-technical">
                02
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 font-sans leading-snug">
                Sector Competitiveness
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-1.5">
              <h3 className="text-xs font-semibold text-neutral-500 font-technical">The issue</h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                Global customers compare India with other destinations on speed, quality and cost of
                doing science.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <h3 className="text-xs font-semibold text-[#1E5F2F] font-technical">
                What IPSO is doing
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                Benchmarking the sector through the BCG–IPSO report and taking members’ operating
                priorities to Government.
              </p>
              <Link
                to="/insights#publications"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors pt-1"
              >
                <span>Read more</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* 3. Talent & Capability Building */}
          <motion.div
            id="talent-capability"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25, margin: '-50px 0px' }}
            transition={rowTransition}
            className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start scroll-mt-36"
          >
            <div className="lg:col-span-3 space-y-2">
              <span className="inline-block text-xs font-semibold tracking-wider text-[#1E5F2F] font-technical">
                03
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 font-sans leading-snug">
                Talent &amp; Capability Building
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-1.5">
              <h3 className="text-xs font-semibold text-neutral-500 font-technical">The issue</h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                Growth to 2035 depends on a much larger pool of industry-ready scientists and
                engineers.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <h3 className="text-xs font-semibold text-[#1E5F2F] font-technical">
                What IPSO is doing
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                The HR Committee brings members together on skilling and links with academia.
              </p>
              <Link
                to="/membership#committees"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors pt-1"
              >
                <span>Read more</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* 4. Ecosystem Collaboration */}
          <motion.div
            id="ecosystem-collaboration"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25, margin: '-50px 0px' }}
            transition={rowTransition}
            className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start scroll-mt-36"
          >
            <div className="lg:col-span-3 space-y-2">
              <span className="inline-block text-xs font-semibold tracking-wider text-[#1E5F2F] font-technical">
                04
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 font-sans leading-snug">
                Ecosystem Collaboration
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-1.5">
              <h3 className="text-xs font-semibold text-neutral-500 font-technical">The issue</h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                Research and process materials, equipment and services often have to be imported,
                with slow approvals.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <h3 className="text-xs font-semibold text-[#1E5F2F] font-technical">
                What IPSO is doing
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                The Supply Chain Committee and engagement on simpler import routes for research
                materials.
              </p>
              <Link
                to="/insights#policy"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors pt-1"
              >
                <span>Read more</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* 5. Global Engagement */}
          <motion.div
            id="global-engagement"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25, margin: '-50px 0px' }}
            transition={rowTransition}
            className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start scroll-mt-36"
          >
            <div className="lg:col-span-3 space-y-2">
              <span className="inline-block text-xs font-semibold tracking-wider text-[#1E5F2F] font-technical">
                05
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 font-sans leading-snug">
                Global Engagement
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-1.5">
              <h3 className="text-xs font-semibold text-neutral-500 font-technical">The issue</h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                The sector’s capability is not yet matched by its visibility with global customers
                and partners.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <h3 className="text-xs font-semibold text-[#1E5F2F] font-technical">
                What IPSO is doing
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-technical">
                Presenting the collective case for Indian CRDMO at national and international
                forums, starting with BioAsia.
              </p>
              <Link
                to="/insights#news"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors pt-1"
              >
                <span>Read more</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default FocusAreasListSection;
