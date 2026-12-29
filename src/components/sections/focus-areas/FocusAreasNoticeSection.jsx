import { motion, useReducedMotion } from 'framer-motion';
import { Info } from 'lucide-react';

export function FocusAreasNoticeSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Pre-launch preview notice"
      className="py-4 sm:py-5 bg-[#FDF5F0] border-b border-[#FBC8B4]/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4"
        >
          <div className="flex items-start sm:items-center gap-3">
            <span className="mt-0.5 sm:mt-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[#FBC8B4] text-[#B83F0A] shrink-0">
              <Info className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <p className="text-neutral-700 font-technical leading-snug">
              <span className="font-semibold text-[#B83F0A]">Preview note:</span> This Focus Areas
              page is currently enabled for review and will be hidden when the website goes live.
            </p>
          </div>
          <span className="inline-flex self-start sm:self-auto items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-white border border-[#FBC8B4] text-[#B83F0A] font-technical shrink-0">
            Temporary page
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default FocusAreasNoticeSection;
