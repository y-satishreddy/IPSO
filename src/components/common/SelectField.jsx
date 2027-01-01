import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

/**
 * Accessible custom select control guaranteeing exact 44px height,
 * vertical centering, and smooth dropdown animation.
 */
export function SelectField({ id, value, options = [], onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full h-11 min-h-0 px-3.5 py-0 rounded-xl border border-black/20 bg-white hover:bg-white text-base sm:text-sm text-neutral-900 font-normal font-technical flex items-center justify-between gap-2 text-left shadow-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] transition-colors hover:border-black/35"
      >
        <span className="truncate">{value}</span>
        <ChevronDown
          className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-labelledby={id}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 mt-1.5 py-1.5 rounded-xl bg-white border border-black/15 shadow-[0_12px_28px_rgba(0,0,0,0.08)] z-40"
          >
            {options.map((opt) => {
              const selected = opt === value;
              return (
                <li key={opt}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`w-full min-h-0 px-3.5 py-2.5 rounded-none border-0 shadow-none text-sm font-technical flex items-center justify-between text-left transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#EAF3EC] hover:bg-[#EAF3EC] text-[#1E5F2F] font-medium'
                        : 'bg-white text-neutral-800 hover:bg-neutral-50 font-normal'
                    }`}
                  >
                    <span>{opt}</span>
                    {selected && (
                      <Check
                        className="w-4 h-4 text-[#1E5F2F] shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SelectField;
