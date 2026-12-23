import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { FEATURE_FLAGS } from '../../config/featureFlags.js';
import { assetUrl } from '../../utils/assetUrl.js';
import { IconSwap, IconSwapItem } from '../common/IconSwap.jsx';

const backdropVariants = {
  closed: {
    opacity: 0,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
};

const drawerPanelVariants = {
  closed: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
      when: 'beforeChildren',
      staggerChildren: 0.04,
    },
  },
};

const drawerItemVariants = {
  closed: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.14, ease: [0.22, 1, 0.36, 1] },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Header() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (mobileMenuOpen) {
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
    }

    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinkClass = (path) =>
    `relative z-10 px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-medium rounded-md transition-colors duration-150 flex items-center whitespace-nowrap ${
      pathname === path
        ? 'bg-[#1E5F2F] text-white'
        : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/80'
    }`;

  const mobileLinkClass = (path) =>
    `flex items-center justify-between min-h-[48px] px-4 py-3 rounded-lg text-base font-medium transition-colors ${
      pathname === path
        ? 'bg-[#1E5F2F] text-white'
        : 'text-neutral-800 hover:bg-neutral-50 hover:text-[#1E5F2F]'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-[68px] lg:h-[72px] flex items-center justify-between">
        {/* Left: Official IPSO Logo */}
        <div className="flex items-center shrink-0">
          <Link
            to="/"
            className="flex items-center py-1 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] rounded-lg shrink-0"
            aria-label="IPSO Home"
          >
            <img
              src={assetUrl('/logos/ipso-navbar-logo.svg')}
              alt="IPSO — Innovative Pharmaceutical Services Organisation"
              className="h-7 xl:h-8 w-auto object-contain hidden lg:block"
            />
            <img
              src={assetUrl('/logos/Main Color 0.svg')}
              alt="IPSO"
              className="h-7 w-auto object-contain lg:hidden"
            />
          </Link>
        </div>

        {/* Right: Static Navigation + Contact CTA */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          <nav
            className="hidden lg:flex items-center p-1 rounded-lg bg-white border border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            aria-label="Primary Navigation"
          >
            <ul className="flex items-center gap-0.5 xl:gap-1">
              <li>
                <Link to="/" className={navLinkClass('/')}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className={navLinkClass('/about')}>
                  About IPSO
                </Link>
              </li>
              <li>
                <Link to="/membership" className={navLinkClass('/membership')}>
                  Membership
                </Link>
              </li>
              {FEATURE_FLAGS.showFocusAreasPage && (
                <li>
                  <Link to="/focus-areas" className={navLinkClass('/focus-areas')}>
                    Focus Areas
                  </Link>
                </li>
              )}
              <li>
                <Link to="/insights" className={navLinkClass('/insights')}>
                  Insights &amp; Media
                </Link>
              </li>
              <li>
                <Link to="/events" className={navLinkClass('/events')}>
                  Events
                </Link>
              </li>
            </ul>
          </nav>

          <Link
            to="/contact"
            className={`hidden lg:inline-flex items-center gap-2 px-3.5 xl:px-4 py-2 xl:py-2.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F] cursor-pointer ${
              pathname === '/contact'
                ? 'bg-[#C94A0F] text-white'
                : 'bg-[#171717] text-white hover:bg-[#C94A0F]'
            }`}
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden min-w-[44px] min-h-[44px] p-0 bg-white hover:bg-neutral-50 border border-black/10 text-neutral-800 hover:text-[#1E5F2F] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <IconSwap>
              <IconSwapItem key={mobileMenuOpen ? 'close' : 'open'}>
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.5} />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={1.5} />
                )}
              </IconSwapItem>
            </IconSwap>
          </button>
        </div>
      </div>

      {/* Mobile Drawer — direct motion wrapper inside AnimatePresence so both open & close animate */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial="closed"
            animate="open"
            exit="closed"
            className="lg:hidden fixed inset-0 z-50"
          >
            <motion.div
              variants={shouldReduceMotion ? undefined : backdropVariants}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-neutral-950/50 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              variants={
                shouldReduceMotion
                  ? { closed: { opacity: 0 }, open: { opacity: 1 } }
                  : drawerPanelVariants
              }
              className="relative mx-4 mt-4 p-6 bg-white rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.14)] border border-black/10 max-h-[88vh] overflow-y-auto origin-top"
            >
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                <img
                  src={assetUrl('/logos/ipso-navbar-logo.svg')}
                  alt="IPSO"
                  className="h-7 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-0 p-2 bg-transparent hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 shadow-none border-0"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <ul className="py-4 space-y-1.5">
                <motion.li variants={shouldReduceMotion ? undefined : drawerItemVariants}>
                  <Link to="/" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/')}>
                    <span>Home</span>
                  </Link>
                </motion.li>
                <motion.li variants={shouldReduceMotion ? undefined : drawerItemVariants}>
                  <Link to="/about" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/about')}>
                    <span>About IPSO</span>
                  </Link>
                </motion.li>
                <motion.li variants={shouldReduceMotion ? undefined : drawerItemVariants}>
                  <Link to="/membership" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/membership')}>
                    <span>Membership</span>
                  </Link>
                </motion.li>
                {FEATURE_FLAGS.showFocusAreasPage && (
                  <motion.li variants={shouldReduceMotion ? undefined : drawerItemVariants}>
                    <Link to="/focus-areas" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/focus-areas')}>
                      <span>Focus Areas</span>
                    </Link>
                  </motion.li>
                )}
                <motion.li variants={shouldReduceMotion ? undefined : drawerItemVariants}>
                  <Link to="/insights" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/insights')}>
                    <span>Insights &amp; Media</span>
                  </Link>
                </motion.li>
                <motion.li variants={shouldReduceMotion ? undefined : drawerItemVariants}>
                  <Link to="/events" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/events')}>
                    <span>Events</span>
                  </Link>
                </motion.li>
              </ul>

              <motion.div
                variants={shouldReduceMotion ? undefined : drawerItemVariants}
                className="pt-3 border-t border-black/[0.06]"
              >
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-center gap-2 w-full h-12 rounded-lg text-sm font-medium transition-colors ${
                    pathname === '/contact'
                      ? 'bg-[#C94A0F] text-white'
                      : 'bg-[#171717] text-white hover:bg-[#C94A0F]'
                  }`}
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
