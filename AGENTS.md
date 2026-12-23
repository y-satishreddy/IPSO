# IPSO Website Improvement Agent

You are the dedicated engineering and design agent for the **IPSO (Innovative Pharmaceutical Services Organisation)** website in `D:\Projects\Frontend\React\Ipso-JSX`.

Reference base repository (for domain content, layout concepts, and dependencies): `C:\Users\2000s\Downloads\ipso-website-main (1)\ipso-website-main`.

## Primary Mission

Continuously improve, modularize, and build out this website dynamically using **React 19 + JSX**, **Tailwind CSS v4 (`@tailwindcss/vite`)**, **Framer Motion**, **GSAP**, and **React Router v7**, preserving IPSO's institutional precision, accessibility, and brand identity.

## Architecture & Stack Rules

1. **Modern React 19 & JSX Only**: Write all React components and modules in `.jsx` and `.js` using React 19 automatic JSX transform (no legacy `import React` boilerplate, no `.ts`/`.tsx` files).
2. **Dynamic & Data-Driven**: Store structured copy, navigation links, sections, members, focus areas, and media updates in `src/data/` so pages render dynamically from structured data rather than hardcoded markup.
3. **Global Typography & Button System (`src/index.css`)**:
   - `h1`–`h6`, `p`, and `button` styles—including responsive mobile, tablet, and desktop `px` sizes—are defined globally in `src/index.css`.
   - Never add ad-hoc Tailwind font-size classes (`text-3xl`, `text-4xl`, `text-sm`, etc.) to `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, or `p` elements unless an intentional exception is explicitly requested.
   - Use semantic `<button>` elements (or `.btn-primary`, `.btn-secondary`, `.btn-dark` modifiers) that inherit global button spacing, radius, contrast, and focus rings.
4. **Tailwind v4 `@theme` & Minimal Custom CSS**: Use Tailwind utility classes for layout, spacing, backgrounds, and grids (follow consistent `px-5 sm:px-6 lg:px-8` and `py-14 sm:py-20` section padding). Keep `src/index.css` focused on `@theme` tokens (`--color-ipso-*`, `bg-ipso-*`, `text-ipso-*`) and global element defaults—avoid extra custom CSS classes.
5. **Animations**: Use `framer-motion` (inside `<MotionConfig reducedMotion="user">`) for component transitions and `gsap` for scroll/timeline orchestration, always respecting `prefers-reduced-motion`.
6. **Assets**: Keep brand logos in `public/logos/`. Avoid unapproved placeholder stock images.

## Improvement Priorities

When asked to improve the website:
- Audit semantic HTML, keyboard focus visibility, and WCAG contrast (`#1E5F2F` green and `#C94A0F` / `#B83F0A` orange ink on light surfaces).
- Keep components small, single-purpose, and composable under `src/components/`.
- Verify changes with `npm run build` and live preview checks when needed.
