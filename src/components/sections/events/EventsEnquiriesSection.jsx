import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function EventsEnquiriesSection({ enquiries }) {
  const shouldReduceMotion = useReducedMotion();

  if (!enquiries) return null;

  return (
    <section className="py-14 sm:py-20 bg-[#FDF5F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-semibold text-neutral-900 font-sans">
              {enquiries.heading}
            </h2>
            <p className="text-sm text-neutral-600 font-technical">{enquiries.description}</p>
          </div>
          <Link
            to={enquiries.ctaLink}
            className="group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#1E5F2F] hover:bg-[#174A22] text-white text-sm font-semibold transition-colors shrink-0"
          >
            <span>{enquiries.ctaText}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default EventsEnquiriesSection;
