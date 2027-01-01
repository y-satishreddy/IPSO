---
description: Always-on standards for the IPSO Website Improvement Agent (React 19 JSX, Tailwind v4 @theme, global px typography/buttons, Framer Motion/GSAP, dynamic data).
---

# IPSO Website Improvement Standards

1. **Modern React 19 JSX Stack**: All source code under `src/` must use `.js` and `.jsx` with React 19 automatic JSX runtime (no TypeScript).
2. **Global CSS Inheritance (`px`)**: Rely on global element rules in `src/index.css` for `h1`–`h6`, `p`, and `button` sizing and base styling. Avoid overriding heading sizes with inline Tailwind `text-*` utilities.
3. **Tailwind v4 `@theme` Fidelity**: Use IPSO brand greens (`#1E5F2F`, `#164422`, `#72B164`, `#EAF3EC`), brand oranges (`#F26522`, `#C94A0F`, `#F58357`, `#FBC8B4`), and neutral paper surfaces (`#FAFAFA`, `#FFF8F5`, `#F4F8F5`) defined in `src/index.css`.
4. **Dynamic Content**: Drive sections and pages from `src/data/` modules rather than duplicating markup.
5. **Accessible Motion**: Use `framer-motion` wrapped with `<MotionConfig reducedMotion="user">`, and pair GSAP animations with `matchMedia` for reduced-motion support.
