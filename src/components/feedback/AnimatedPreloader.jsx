import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { assetUrl } from '../../utils/assetUrl.js';

export function AnimatedPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (isVisible) {
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      html.scrollTop = 0;
      body.scrollTop = 0;
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
    }

    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
    };
  }, [isVisible]);

  useEffect(() => {
    let timeoutId;
    const intervalId = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(intervalId);
          timeoutId = window.setTimeout(() => {
            if (!completedRef.current) {
              completedRef.current = true;
              setIsVisible(false);
              onCompleteRef.current?.();
            }
          }, 260);
          return 100;
        }
        const increment = Math.floor(Math.random() * 18) + 12;
        return Math.min(prev + increment, 100);
      });
    }, 80);

    return () => {
      window.clearInterval(intervalId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  const handleSkip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsVisible(false);
    onCompleteRef.current?.();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading IPSO website"
          initial={{ opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  y: -16,
                  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="fixed inset-0 z-[100] overflow-hidden flex flex-col items-center justify-center bg-[#FAFAFA] text-neutral-900 px-6"
        >
          <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8"
            >
              <img
                src={assetUrl('/logos/ipso-navbar-logo.svg')}
                alt="IPSO"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </motion.div>

            {/* Progress bar */}
            <div className="w-56 h-1 bg-neutral-200 rounded-full overflow-hidden">
              <div
                className="h-full transition-[width] duration-150 ease-out"
                style={{
                  width: `${progress}%`,
                  backgroundColor: progress < 50 ? '#F26522' : '#1E5F2F',
                }}
              />
            </div>

            <div className="mt-3 flex items-center justify-end w-56 text-xs text-neutral-500 font-technical tabular-nums">
              <span>{progress}%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 min-h-0 px-3 py-2 text-xs bg-white hover:bg-[#FFF8F5] text-neutral-600 hover:text-[#C94A0F] border border-black/10 hover:border-[#F26522]/45 shadow-none"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AnimatedPreloader;
