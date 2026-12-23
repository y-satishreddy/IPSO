import { useEffect, useState } from 'react';

/**
 * Sticky capsule sub-navigation bar for multi-section pages.
 * Aligns flush below the sticky header (68px mobile/tablet, 72px desktop).
 */
export function PageCapsules({ items = [] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const syncFromHash = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId && items.some((item) => item.id === hashId)) {
        setActiveId(hashId);
      }
    };
    syncFromHash();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-140px 0px -65% 0px', threshold: 0.01 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    window.addEventListener('hashchange', syncFromHash);
    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, [items]);

  const handleClick = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      window.history.replaceState(null, '', `#${id}`);
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[68px] lg:top-[72px] z-30 bg-white/[0.98] backdrop-blur-md border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto relative">
        <div className="px-5 sm:px-6 lg:px-8 pr-10 sm:pr-6 lg:pr-8 py-2.5 flex items-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap lg:flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,black_0%,black_90%,transparent_100%)] sm:[mask-image:none]">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors font-technical whitespace-nowrap ${
                  isActive
                    ? 'bg-[#EAF3EC] text-[#1E5F2F] border-[#1E5F2F]'
                    : 'bg-white text-neutral-600 border-black/10 hover:text-[#1E5F2F] hover:border-[#1E5F2F]/50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default PageCapsules;
