import { motion, useReducedMotion } from 'framer-motion';

export function ContactBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-12 sm:py-16 bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
          >
            Contact Us
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal"
          >
            Get in touch with the IPSO Secretariat for membership, partnership, Government or media
            enquiries.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default ContactBanner;
