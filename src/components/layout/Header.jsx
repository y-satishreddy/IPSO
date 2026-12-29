import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation.js';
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

const dropdownMenuVariants = {
  closed: {
    opacity: 0,
    y: 6,
    scale: 0.98,
    transition: { duration: 0.14, ease: [0.22, 1, 0.36, 1] },
  },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
  },
};

const accordionVariants = {
  closed: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
  open: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Header() {
  const { pathname, search, hash } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [expandedMobileId, setExpandedMobileId] = useState(null);
  const desktopNavRef = useRef(null);
  const closeTimerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdownId(null);
  }, [pathname, search, hash]);

  useEffect(() => {
    const activeParent = PRIMARY_NAV_ITEMS.find(
      (item) => item.to === pathname && item.sections?.length
    );
    if (mobileMenuOpen) {
      setExpandedMobileId(activeParent?.id ?? null);
    }
  }, [mobileMenuOpen, pathname]);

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
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setOpenDropdownId(null);
      }
    };

    const handlePointerDown = (e) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(e.target)) {
        setOpenDropdownId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      clearCloseTimer();
    };
  }, []);

  const handleDesktopMouseEnter = (id) => {
    clearCloseTimer();
    setOpenDropdownId(id);
  };

  const handleDesktopMouseLeave = (id) => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdownId((prev) => (prev === id ? null : prev));
    }, 130);
  };

  const handleParentLinkClick = (targetPath) => {
    clearCloseTimer();
    setOpenDropdownId(null);
    setMobileMenuOpen(false);

    if (pathname === targetPath && !search && !hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleSectionLinkClick = (targetPath, section) => {
    clearCloseTimer();
    setOpenDropdownId(null);
    setMobileMenuOpen(false);

    if (section.to) {
      if (pathname === targetPath) {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
        });
      }
      return;
    }

    if (pathname === targetPath && hash === `#${section.id}`) {
      const el = document.getElementById(section.id);
      if (el) {
        el.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  };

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
            onClick={() => handleParentLinkClick('/')}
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

        {/* Right: Primary Navigation + Contact CTA */}
        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          <nav
            ref={desktopNavRef}
            className="hidden lg:flex items-center p-1 rounded-lg bg-white border border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            aria-label="Primary Navigation"
          >
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.to;
                const hasSections = Boolean(item.sections?.length);
                const isOpen = openDropdownId === item.id;

                if (!hasSections) {
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.to}
                        onClick={() => handleParentLinkClick(item.to)}
                        className={navLinkClass(item.to)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => handleDesktopMouseEnter(item.id)}
                    onMouseLeave={() => handleDesktopMouseLeave(item.id)}
                  >
                    <div
                      className={`relative z-10 flex items-center rounded-md transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#1E5F2F] text-white'
                          : isOpen
                            ? 'bg-neutral-100/80 text-neutral-900'
                            : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/80'
                      }`}
                    >
                      <Link
                        to={item.to}
                        onClick={() => handleParentLinkClick(item.to)}
                        className="pl-2.5 xl:pl-3.5 pr-1 py-2 text-xs xl:text-sm font-medium whitespace-nowrap rounded-l-md"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        aria-label={`Toggle ${item.label} sections`}
                        onClick={() =>
                          setOpenDropdownId((prev) => (prev === item.id ? null : item.id))
                        }
                        className={`min-h-0 h-auto pl-0.5 pr-2 xl:pr-2.5 py-2 bg-transparent border-0 shadow-none rounded-l-none rounded-r-md hover:bg-transparent ${
                          isActive
                            ? 'text-white/90 hover:text-white'
                            : 'text-neutral-500 hover:text-neutral-900'
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          variants={shouldReduceMotion ? undefined : dropdownMenuVariants}
                          initial={shouldReduceMotion ? false : 'closed'}
                          animate="open"
                          exit={shouldReduceMotion ? undefined : 'closed'}
                          className={`absolute top-full pt-2 z-50 ${
                            item.id === 'events' ? 'right-0' : 'left-0'
                          }`}
                        >
                          <ul
                            aria-label={`${item.label} sections`}
                            className="w-60 rounded-xl bg-white border border-black/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.10)] p-1.5 space-y-0.5"
                          >
                            {item.sections.map((section) => {
                              const sectionTo = section.to || `${item.to}#${section.id}`;
                              const isCurrentSection = section.to
                                ? `${pathname}${search}` === section.to
                                : pathname === item.to && hash === `#${section.id}`;
                              return (
                                <li key={section.id}>
                                  <Link
                                    to={sectionTo}
                                    onClick={() => handleSectionLinkClick(item.to, section)}
                                    className={`block px-3 py-2 rounded-lg text-xs xl:text-sm font-technical transition-colors ${
                                      isCurrentSection
                                        ? 'bg-[#EAF3EC] text-[#1E5F2F] font-medium'
                                        : 'text-neutral-700 hover:bg-[#F4F8F5] hover:text-[#1E5F2F]'
                                    }`}
                                  >
                                    {section.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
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

      {/* Mobile Drawer — Split row (tap label -> full page, tap chevron -> accordion sections) */}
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
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.to;
                  const hasSections = Boolean(item.sections?.length);
                  const isExpanded = expandedMobileId === item.id;

                  if (!hasSections) {
                    return (
                      <motion.li
                        key={item.id}
                        variants={shouldReduceMotion ? undefined : drawerItemVariants}
                      >
                        <Link
                          to={item.to}
                          onClick={() => handleParentLinkClick(item.to)}
                          className={mobileLinkClass(item.to)}
                        >
                          <span>{item.label}</span>
                        </Link>
                      </motion.li>
                    );
                  }

                  return (
                    <motion.li
                      key={item.id}
                      variants={shouldReduceMotion ? undefined : drawerItemVariants}
                    >
                      <div
                        className={`flex items-center rounded-lg transition-colors ${
                          isActive
                            ? 'bg-[#1E5F2F] text-white'
                            : 'text-neutral-800 hover:bg-neutral-50'
                        }`}
                      >
                        <Link
                          to={item.to}
                          onClick={() => handleParentLinkClick(item.to)}
                          className={`flex-1 flex items-center min-h-[48px] pl-4 pr-2 py-3 text-base font-medium rounded-l-lg ${
                            isActive ? 'text-white' : 'text-neutral-800 hover:text-[#1E5F2F]'
                          }`}
                        >
                          <span>{item.label}</span>
                        </Link>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${item.label} sections`}
                          onClick={() =>
                            setExpandedMobileId((prev) => (prev === item.id ? null : item.id))
                          }
                          className={`min-w-[44px] min-h-[44px] p-0 mr-1 bg-transparent border-0 shadow-none rounded-lg ${
                            isActive
                              ? 'text-white/90 hover:bg-white/10 hover:text-white'
                              : 'text-neutral-500 hover:bg-neutral-100 hover:text-[#1E5F2F]'
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.ul
                            variants={shouldReduceMotion ? undefined : accordionVariants}
                            initial={shouldReduceMotion ? false : 'closed'}
                            animate="open"
                            exit={shouldReduceMotion ? undefined : 'closed'}
                            aria-label={`${item.label} sections`}
                            className="overflow-hidden ml-4 pl-3 mt-1 border-l border-[#1E5F2F]/20 space-y-0.5"
                          >
                            {item.sections.map((section) => {
                              const sectionTo = section.to || `${item.to}#${section.id}`;
                              const isCurrentSection = section.to
                                ? `${pathname}${search}` === section.to
                                : pathname === item.to && hash === `#${section.id}`;
                              return (
                                <li key={section.id}>
                                  <Link
                                    to={sectionTo}
                                    onClick={() => handleSectionLinkClick(item.to, section)}
                                    className={`block px-3 py-2 rounded-lg text-sm font-technical transition-colors ${
                                      isCurrentSection
                                        ? 'bg-[#EAF3EC] text-[#1E5F2F] font-medium'
                                        : 'text-neutral-600 hover:bg-[#F4F8F5] hover:text-[#1E5F2F]'
                                    }`}
                                  >
                                    {section.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                variants={shouldReduceMotion ? undefined : drawerItemVariants}
                className="pt-3 border-t border-black/[0.06]"
              >
                <Link
                  to="/contact"
                  onClick={() => handleParentLinkClick('/contact')}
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
