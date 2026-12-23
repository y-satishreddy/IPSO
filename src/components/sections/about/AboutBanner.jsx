import { motion, useReducedMotion } from 'framer-motion';
import { HeroPixelCanvas } from '../../common/HeroPixelCanvas.jsx';

export function AboutBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative py-12 sm:py-16 border-b border-black/[0.08] overflow-hidden [background-size:32px_32px] [background-image:linear-gradient(to_right,rgba(0,0,0,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.035)_1px,transparent_1px)]">
      <HeroPixelCanvas />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl space-y-4">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
          >
            About IPSO
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal"
          >
            An industry-led, not-for-profit association representing India’s Contract Research,
            Development and Manufacturing ecosystem.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default AboutBanner;
