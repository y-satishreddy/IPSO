import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, Mail, MapPin } from 'lucide-react';

export function FeaturedEventSection({ featuredEvent, isVisible }) {
  const shouldReduceMotion = useReducedMotion();

  if (!featuredEvent) return null;

  const mailHref = `mailto:${featuredEvent.contactEmail}?subject=${encodeURIComponent(
    `Event Enquiry: ${featuredEvent.title}`
  )}`;

  return (
    <AnimatePresence initial={false}>
      {isVisible && (
        <motion.section
          key="featured-event-band"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="py-12 sm:py-16 bg-[#164422] text-white"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block text-xs font-semibold text-white bg-white/15 px-3 py-1 rounded-full font-technical">
                    Featured · {featuredEvent.status}
                  </span>
                  <span className="inline-block text-xs font-semibold text-[#FBC8B4] bg-white/10 px-3 py-1 rounded-full font-technical">
                    {featuredEvent.category}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white font-sans leading-snug">
                  {featuredEvent.title}
                </h2>

                <p className="text-sm sm:text-base text-[#D4E8D9] font-technical leading-relaxed max-w-2xl">
                  {featuredEvent.summary}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#E3EFE6] font-technical">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar
                      className="w-4 h-4 text-[#F08A4B]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{featuredEvent.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="w-4 h-4 text-[#F08A4B]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{featuredEvent.location}</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={mailHref}
                  className="w-full sm:w-auto h-11 px-5 rounded-xl border border-[#9FCAA9] text-white hover:bg-white/10 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{featuredEvent.ctaText}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

export default FeaturedEventSection;
