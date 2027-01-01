import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ScrollToTop } from '../common/ScrollToTop.jsx';
import { AnimatedPreloader } from '../feedback/AnimatedPreloader.jsx';
import { Footer } from './Footer.jsx';
import { Header } from './Header.jsx';

function resetScrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function MainLayout() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    resetScrollToTop();
  }, []);

  useEffect(() => {
    if (preloaderDone) {
      resetScrollToTop();
    }
  }, [preloaderDone]);

  const handlePreloaderComplete = useCallback(() => {
    resetScrollToTop();
    setPreloaderDone(true);
  }, []);

  return (
    <>
      {/* Keyboard accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#1E5F2F] focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      <AnimatedPreloader onComplete={handlePreloaderComplete} />

      <div
        aria-hidden={!preloaderDone}
        className={`flex flex-col transition-opacity duration-300 ${
          preloaderDone
            ? 'min-h-screen opacity-100'
            : 'h-screen overflow-hidden opacity-0 pointer-events-none select-none'
        }`}
      >
        <ScrollToTop />
        <Header />

        <main id="main-content" className="flex-1 flex flex-col" tabIndex={-1}>
          <Outlet />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default MainLayout;
