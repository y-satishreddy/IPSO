import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Displays every newly navigated page from the top immediately before paint
 * with zero scrolling animation, while keeping instant hash positioning across routes.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      prevPathnameRef.current = pathname;
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (!hash) return;

    const isSamePageHash = prevPathnameRef.current === pathname;
    prevPathnameRef.current = pathname;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetId = hash.slice(1);

    window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({
          behavior: isSamePageHash && !prefersReducedMotion ? 'smooth' : 'auto',
          block: 'start',
        });
      }
    });
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;
