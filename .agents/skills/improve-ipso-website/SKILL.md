---
name: improve-ipso-website
description: >-
  Audit and enhance the IPSO React 19 JSX website for dynamic data architecture,
  Tailwind v4 @theme consistency, global px typography/buttons, Framer Motion/GSAP polish,
  accessibility, and production build health.
---

# Improve IPSO Website

Use this workflow whenever building new sections or improving existing pages in `D:\Projects\Frontend\React\Ipso-JSX`.

## Workflow Steps

1. **Check Design Tokens & Global CSS**:
   - Inspect `src/index.css` (`@theme` tokens and `@layer base` `px` rules).
   - Ensure headings (`h1`–`h6`), `p`, and `button` rely on global rules rather than scattered font-size classes.
2. **Verify Dynamic Data Separation**:
   - Place section copy, cards, navigation items, and metadata in `src/data/`.
   - Render lists and grids dynamically via `.map()`.
3. **Enhance Components & Motion**:
   - Build modular JSX components in `src/components/`.
   - Use `framer-motion` for entrance/state transitions and `gsap` for scroll-triggered sequences while respecting `prefers-reduced-motion`.
4. **Accessibility & Contrast Check**:
   - Verify keyboard navigation, visible focus states (`#1E5F2F`), `alt` text on `/logos/` assets, and WCAG AA contrast.
5. **Build & Verify**:
   - Run `npm run build` to confirm zero bundling or CSS errors.
