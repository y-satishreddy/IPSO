import { motion, useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';
import { useFlagshipReport } from '../../hooks/useFlagshipReport.js';

function FlagshipReportSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading flagship report"
      className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center animate-pulse"
    >
      <div className="space-y-4">
        <div className="h-6 w-56 rounded-full bg-white/15" />
        <div className="h-10 w-full rounded-lg bg-white/15" />
        <div className="h-10 w-4/5 rounded-lg bg-white/15" />
        <div className="h-5 w-full rounded bg-white/10" />
        <div className="h-5 w-11/12 rounded bg-white/10" />
        <div className="h-11 w-56 rounded-xl bg-white/15 mt-6" />
      </div>

      <div className="rounded-2xl bg-[#0F3117] border border-white/15 p-6 sm:p-7 h-72" />
    </div>
  );
}

export function FlagshipReport() {
  const { reportData, isLoading } = useFlagshipReport();
  const shouldReduceMotion = useReducedMotion();

  const chart = reportData?.chart;
  const today = chart?.todayBar;
  const projected = chart?.projectedBar;

  return (
    <section className="py-14 sm:py-20 bg-[#164422] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {isLoading || !reportData ? (
          <FlagshipReportSkeleton />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-block text-xs font-semibold text-white bg-white/15 px-3.5 py-1 rounded-full mb-4 font-technical">
                {reportData.badge}
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white font-sans mb-4 leading-tight">
                {reportData.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#D4E8D9] font-technical leading-relaxed">
                {reportData.description}
              </p>
              <div className="mt-6">
                <a
                  href={reportData.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 inline-flex items-center justify-center gap-2 px-5 rounded-xl text-sm font-semibold border border-[#9FCAA9] text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{reportData.ctaText}</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl bg-[#0F3117] border border-white/15 p-6 sm:p-7 space-y-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans leading-none">
                    {chart.headlineMetric}
                  </div>
                  <p className="text-sm text-[#CFE2D4] font-technical mt-2">
                    {chart.metricSubtitle}
                  </p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#F26522]/20 text-[#FBC8B4] border border-[#F58357]/35 font-technical">
                  {chart.cagrBadge}
                </span>
              </div>

              {/* Proportional Scale Comparison Chart */}
              <div className="relative pt-1">
                <div className="space-y-5 relative">
                  <div
                    className="grid grid-cols-5 pointer-events-none absolute inset-0"
                    aria-hidden="true"
                  >
                    {[0, 1, 2, 3, 4].map((col) => (
                      <div key={col} className="border-r border-white/[0.08] first:border-l" />
                    ))}
                  </div>

                  {/* Bar 1: Today */}
                  <div className="relative z-10">
                    <div className="flex items-baseline justify-between gap-3 text-sm mb-2 font-technical">
                      <span className="text-[#E3EFE6] font-medium">{today.label}</span>
                      <span className="text-white font-semibold tabular-nums whitespace-nowrap">
                        {today.value}
                      </span>
                    </div>
                    <div className="h-9 rounded-lg bg-white/[0.07] border border-white/10 relative overflow-hidden flex items-center">
                      <motion.div
                        initial={shouldReduceMotion ? false : { width: 0 }}
                        whileInView={{ width: `${today.basePercent}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-[#9FCAA9] rounded-l-md shrink-0"
                      />
                      <motion.div
                        initial={shouldReduceMotion ? false : { width: 0 }}
                        whileInView={{ width: `${today.rangePercent}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-[#9FCAA9]/40 border-l border-dashed border-[#D4E8D9] border-r-2 border-r-[#D4E8D9] shrink-0"
                      />
                      <span className="ml-2.5 text-xs text-[#CFE2D4] font-technical truncate">
                        {today.note}
                      </span>
                    </div>
                  </div>

                  {/* Bar 2: Projected */}
                  <div className="relative z-10">
                    <div className="flex items-baseline justify-between gap-3 text-sm mb-2 font-technical">
                      <span className="text-white font-medium">{projected.label}</span>
                      <span className="text-[#FBC8B4] font-semibold tabular-nums whitespace-nowrap">
                        {projected.value}
                      </span>
                    </div>
                    <div className="h-9 rounded-lg bg-white/[0.07] border border-white/10 relative overflow-hidden flex">
                      <motion.div
                        initial={shouldReduceMotion ? false : { width: 0 }}
                        whileInView={{ width: `${projected.basePercent}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-l-md bg-[linear-gradient(90deg,#E8641E_0%,#F58357_100%)] shrink-0"
                      />
                      <motion.div
                        initial={shouldReduceMotion ? false : { width: 0 }}
                        whileInView={{ width: `${projected.rangePercent}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-[#F58357]/35 border-l-2 border-dashed border-white/80 rounded-r-md flex items-center justify-center shrink-0 overflow-hidden"
                      >
                        <span className="text-[10px] font-semibold text-white/95 font-technical hidden sm:inline">
                          {projected.rangeTag}
                        </span>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Axis scale ticks */}
                <div className="flex justify-between text-[11px] text-[#9FCAA9]/80 font-technical tabular-nums mt-2.5 pt-1 border-t border-white/10">
                  {chart.ticks.map((tick) => (
                    <span key={tick}>{tick}</span>
                  ))}
                </div>
              </div>

              {/* Legend & Source */}
              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B9D2BF] font-technical">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#F26522] inline-block" />
                    <span>{chart.legendBase}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#F58357]/35 border border-dashed border-white/80 inline-block" />
                    <span>{chart.legendUpper}</span>
                  </span>
                </div>
                <span>{chart.source}</span>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

export default FlagshipReport;
