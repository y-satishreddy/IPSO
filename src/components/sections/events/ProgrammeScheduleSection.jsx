import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';

export function ProgrammeScheduleSection({ schedule, events }) {
  const shouldReduceMotion = useReducedMotion();

  if (!schedule) return null;

  return (
    <section className="py-14 sm:py-20 bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              {schedule.heading}
            </h2>
            <p className="text-sm text-neutral-600 font-technical mt-1">{schedule.subheading}</p>
          </div>
        </motion.div>

        {events.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white border border-black/[0.08] text-center">
            <p className="text-sm sm:text-base text-neutral-600 font-technical">
              No events match the selected filter right now.
            </p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {events.map((event, idx) => {
                const isPast = event.status === 'Past Convening';
                return (
                  <motion.article
                    key={event.id}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.06, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 ${
                      isPast ? 'border-t-[#F26522]/70' : 'border-t-[#1E5F2F]/70'
                    } shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-200 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                        <span
                          className={`inline-block text-xs font-semibold px-3 py-1 rounded-full font-technical ${
                            isPast
                              ? 'bg-[#FDF5F0] text-[#B83F0A]'
                              : 'bg-[#EAF3EC] text-[#1E5F2F]'
                          }`}
                        >
                          {event.status}
                        </span>
                        <span className="text-xs font-medium text-neutral-500 font-technical">
                          {event.category}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 font-sans leading-snug">
                        {event.title}
                      </h3>

                      <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-600 font-technical">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar
                            className="w-3.5 h-3.5 text-[#1E5F2F]"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>{event.date}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="w-3.5 h-3.5 text-[#B83F0A]"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>{event.location}</span>
                        </span>
                      </div>

                      <p className="text-sm text-neutral-600 font-technical leading-relaxed mt-3">
                        {event.summary}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-black/[0.06]">
                      {event.link ? (
                        <Link
                          to={event.link}
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors"
                        >
                          <span>Read convening summary</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </Link>
                      ) : (
                        <a
                          href={`mailto:${schedule.contactEmail}?subject=${encodeURIComponent(
                            `Event Enquiry: ${event.title}`
                          )}`}
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5F2F] hover:text-[#B83F0A] transition-colors"
                        >
                          <span>Enquire with Secretariat</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default ProgrammeScheduleSection;
