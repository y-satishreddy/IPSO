# IPSO — Innovative Pharmaceutical Services Organisation Website

> **Official institutional web platform for IPSO**, representing India’s Contract Research, Development and Manufacturing (CRDMO) industry — uniting 11 founding CRDMO leaders to advance policy reform, regulatory clarity, ecosystem collaboration, and industry-ready talent toward a USD 22–25 billion sector by 2035.

Built with **React 19 (JSX)**, **Vite 8**, **Tailwind CSS v4**, and **Framer Motion**, this application combines high-speed static navigation and content sections with resilient API-driven modules (`useApiData` with per-field normalization and instant fallback), interactive `<canvas>` grid hover effects, accessible forms, and subpath-ready GitHub Pages deployment.

- **Repository:** [github.com/y-satishreddy/IPSO](https://github.com/y-satishreddy/IPSO)
- **Static Deployment Workflow:** [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (publishes to `https://y-satishreddy.github.io/IPSO/` once GitHub Pages source is set to **GitHub Actions** in repository settings)

---

## Tech Stack

| Layer | Technology | Version |
| :--- | :--- | :--- |
| UI Framework | React (JSX) + React DOM | `19.3.1` |
| Build Tool | Vite + `@vitejs/plugin-react` | `8.4.5` / `6.3.1` |
| Styling | Tailwind CSS v4 + `@tailwindcss/vite` | `4.3.5` |
| Routing | React Router DOM (`createBrowserRouter`) | `7.18.8` |
| Animations | Framer Motion + GSAP | `15.0.3` / `3.15.1` |
| Icons | Lucide React | `1.95.0` |

---

## Pages & Routing

| Route | Page | Mode & Highlights |
| :--- | :--- | :--- |
| `/` | **Home** | Dynamic Hero Banner (stage switcher + autoplay + `<HeroPixelCanvas />`), static Founding Members Strip, dynamic auto-scrolling Current Initiatives slider, static Focus Areas grid, dynamic BCG–IPSO Flagship Report with growth chart, dynamic Latest Updates |
| `/about` | **About IPSO** | Static banner with `<HeroPixelCanvas />`, sticky `PageCapsules`, static Who We Are / Our Story / Purpose, Vision & Mission / Governance sections, dynamic Leadership & Secretariat grid, dynamic CRDMO Ecosystem metrics |
| `/membership` | **Membership** | Static `#F4F8F5` banner, sticky `PageCapsules`, category comparison table (`Core Member` & `Associate Member`), onboarding workflow & interactive enquiry form (with `Contact number` + custom `SelectField`), 11 founding member cards, 4 committees |
| `/insights` | **Insights & Media** | Static banner with `<HeroPixelCanvas />`, sticky `PageCapsules`, dynamic Publications (BCG–IPSO PDF download), static animated Policy Engagement cards, dynamic News & Updates, dynamic Media Coverage press cards |
| `/events` | **Events** | Unified single-API page (`banner`, `featuredEvent`, `schedule`, `events`, `enquiries`), static sticky filter strip (`All events`, `Upcoming`, `Past convenings`), animated deep-green Featured band, filterable Programme Schedule grid, Enquiries CTA |
| `/contact` | **Contact Us** | Static `#F4F8F5` banner, `Send us a message` enquiry form (`Phone number` validation + custom `SelectField` + `mailto:` confirmation state), animated Email, Secretariat Office & Registered Office cards |
| `/focus-areas` | **Focus Areas** *(Hidden by flag)* | Kept intact in code (`src/pages/FocusAreas.jsx`) and toggled off via `FEATURE_FLAGS.showFocusAreasPage: false` |
| `/ecosystem` | **Redirect** | Redirects to `/about#ecosystem` (or `/focus-areas` when `showFocusAreasPage` is enabled) |

---

## Screenshots

### Desktop Views (`1440x900`)

| Home — Hero Banner & Pixel Grid | About IPSO — Banner, Capsules & Who We Are |
| :---: | :---: |
| ![Home Desktop Hero](docs/screenshots/home-desktop.png) | ![About Desktop](docs/screenshots/about-desktop.png) |

| Membership — Categories & Capsules | Membership — Onboarding & Enquiry Form |
| :---: | :---: |
| ![Membership Desktop](docs/screenshots/membership-desktop.png) | ![Membership Form Desktop](docs/screenshots/membership-form-desktop.png) |

| Insights & Media — Banner & Publications | Events — Filter Strip & Featured Convening |
| :---: | :---: |
| ![Insights Desktop](docs/screenshots/insights-desktop.png) | ![Events Desktop](docs/screenshots/events-desktop.png) |

| Contact Us — Form & Office Cards |
| :---: |
| ![Contact Desktop](docs/screenshots/contact-desktop.png) |

### Tablet (`768x1024`) & Mobile (`390x844`) Responsiveness

| Tablet — Wrapped Capsules & Leadership Grid | Mobile — Home Hero & Drawer Navigation |
| :---: | :---: |
| ![About Tablet](docs/screenshots/about-tablet.png) | ![Home Mobile](docs/screenshots/home-mobile.png) |

---

## Key Concepts & Architecture Used

### 1. Layered MNC Folder Structure
The codebase separates presentation, routing, configuration, API networking, fallback schemas, and reusable hooks:
- `src/pages/` — Top-level route composition (`Home`, `About`, `Membership`, `Insights`, `Events`, `Contact`, `FocusAreas`).
- `src/components/layout/` — App shell (`MainLayout`, static `Header` with animated mobile drawer, static `Footer`).
- `src/components/sections/` — Page-scoped section modules (`about/`, `membership/`, `insights/`, `events/`, `contact/`, `focus-areas/`).
- `src/components/common/` — Reusable UI & behavioral primitives (`HeroPixelCanvas`, `PageCapsules`, `ScrollToTop`, `SelectField`, `IconSwap`).
- `src/components/feedback/` — Initial load `AnimatedPreloader`.
- `src/config/`, `src/data/`, `src/services/`, `src/hooks/` — Centralized API endpoints, feature toggles, local fallbacks, defensive payload normalizers, and React data hooks.

### 2. Dual Data Strategy: Static vs. Dynamic API-with-Fallback
- **Static Sections**: Navigation (`Header`, `Footer`), `FoundingMembersStrip`, `FocusAreasSection`, `PolicyEngagementSection`, `Membership`, `Contact`, and the `EventsFilterStrip` render pure JSX with Tailwind utilities and zero network latency.
- **Dynamic Sections (`useApiData` Hook Pattern)**:
  - Driven by `src/hooks/useApiData.js`, `src/config/apiConfig.js`, `src/services/*Service.js`, and `src/data/*Fallback.js`.
  - **Zero Flash / Skeleton First**: When an API URL is configured in `.env`, `useApiData` renders a matching skeleton while fetching with `AbortController` cleanup rather than flashing fallback content first. If the URL is blank or the request fails, it cleanly falls back to verified local data.
  - **Per-Field Normalization**: Service modules (`bannerService`, `initiativesService`, `reportService`, `updatesService`, `leadershipService`, `ecosystemService`, `publicationsService`, `mediaService`, `eventsService`) validate nested objects and arrays field-by-field so partial backend responses still render complete UI.
  - **Single-API Unified Page Pattern (`/events`)**: `useEventsPage` fetches all dynamic sections for the Events page in a single request (`banner`, `featuredEvent`, `schedule`, `events`, `enquiries`) while keeping the filter strip static.

### 3. Feature Flag Governance (`src/config/featureFlags.js`)
- `FEATURE_FLAGS.showFocusAreasPage` (`false` by default) hides the `/focus-areas` route, omits `Focus Areas` from desktop/mobile header and footer menus, hides `"All focus areas"` on Home, and automatically routes related cards (`Policy & Advocacy`, `Sector Competitiveness`, `Talent & Capability Building`, `Ecosystem Collaboration`, `Global Engagement`) and the Hero secondary button to matching active destinations (`/insights#policy`, `/insights#publications`, `/membership#committees`, `/about#ecosystem`, `/insights#news`).
- Flipping `showFocusAreasPage` to `true` re-enables the complete Focus Areas page and all its links without rewriting components.

### 4. Global Design System & Responsive `px` Typography (`src/index.css`)
- Uses Tailwind CSS v4 `@theme` color and font tokens (`#1E5F2F` IPSO Green, `#F26522` IPSO Orange, `#F4F8F5` Sage Tint, `#FDF5F0` Peach Tint, `"Helvetica Neue"` / `Inter`).
- Declares global responsive `px` defaults for `h1`–`h6`, `p`, and `button` inside `@layer base`, paired with pure Tailwind utility classes across sections and consistent container alignment (`max-w-7xl mx-auto px-5 sm:px-6 lg:px-8`, `py-14 sm:py-20`).

### 5. Motion, Interactive Canvas & Carousel UX
- **Preloader & Scroll Lock (`AnimatedPreloader` + `MainLayout`)**: Locks viewport overflow during intro playback and resets scroll to top so content never starts mid-page.
- **Interactive Grid Canvas (`HeroPixelCanvas.jsx`)**: Draws subtle `32px` IPSO-palette pixel trails on hover over the grid background while computing exclusion bounding boxes around text and buttons (`h1, p, a, button`) so interactive controls stay unobstructed.
- **Scroll-Reveal & Filter Animations (`framer-motion`)**: Wrapped in `<MotionConfig reducedMotion="user">`, using `viewport={{ once: true, amount: 0.25–0.3, margin: '-60px 0px' }}`, staggered card grids, `AnimatePresence` filter transitions (`EventsFilterStrip` / `ProgrammeScheduleSection`), and `useCardSlider` auto-scrolling carousel (`CurrentInitiatives`).

### 6. Instant Top Route Display & Tablet Capsule Clearance
- **`ScrollToTop.jsx` + `index.html`**: Root `scroll-smooth` is omitted and `useLayoutEffect` resets scroll synchronously before browser paint (`behavior: 'instant'`), ensuring navigating from the footer of one page opens the next page directly at the top (`y = 0`) with zero scrolling motion. Same-page capsule links still scroll smoothly.
- **`PageCapsules.jsx`**: Horizontal swipe strip on mobile (`<640px`), wrapping rows on tablet (`sm:flex-wrap lg:flex-nowrap`) to prevent right-edge label clipping, paired with `scroll-mt-44 lg:scroll-mt-36` on target sections so sticky bars never overlap headings.

### 7. Accessible Forms & Validation
- Custom animated **`SelectField.jsx`** dropdown with Escape/outside-click dismissal and Tailwind base-button overrides.
- **Membership** (`Contact number`) and **Contact Us** (`Phone number`) forms validate international numbers using Chromium `/v`-regex-safe patterns (`^\+?[0-9\s\(\)\-]{7,20}$`) and open prefilled `mailto:director@ipso.in` submissions with in-page confirmation states.

### 8. Subpath-Safe GitHub Pages & SPA Routing
- `vite.config.js` reads `VITE_BASE_PATH` (`/` locally, `/IPSO/` in GitHub Actions).
- `src/utils/assetUrl.js` resolves `/logos/...`, `/member-logos/...`, and `/images/...` against `import.meta.env.BASE_URL`.
- `AppRouter.jsx` passes `basename: import.meta.env.BASE_URL` to `createBrowserRouter`.
- `public/404.html` and the `<head>` restore script in `index.html` preserve direct subroute URLs on static GitHub Pages hosting.

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD build & deploy workflow
├── docs/screenshots/              # Verified desktop, tablet & mobile captures
├── public/
│   ├── 404.html                   # GitHub Pages SPA subroute fallback redirect
│   ├── images/banner/             # Hero stage imagery
│   ├── logos/                     # Official IPSO SVG logos
│   └── member-logos/              # 11 founding member company logos
└── src/
    ├── components/
    │   ├── common/                # HeroPixelCanvas, IconSwap, PageCapsules, ScrollToTop, SelectField
    │   ├── feedback/              # AnimatedPreloader
    │   ├── layout/                # Header, Footer, MainLayout
    │   └── sections/              # Home + about/, contact/, events/, focus-areas/, insights/, membership/
    ├── config/                    # apiConfig.js, featureFlags.js
    ├── data/                      # Local fallback payloads for all dynamic sections
    ├── hooks/                     # useApiData, useCardSlider, and domain hooks
    ├── pages/                     # Route page components
    ├── routes/                    # AppRouter.jsx
    ├── services/                  # Fetch + payload normalization layer
    └── utils/                     # assetUrl.js
```

---

## Environment Variables

Copy `.env.example` to `.env` and supply any backend endpoints you want to activate (leave blank to use local fallback data):

```env
VITE_HERO_BANNER_API_URL=
VITE_CURRENT_INITIATIVES_API_URL=
VITE_FLAGSHIP_REPORT_API_URL=
VITE_LATEST_UPDATES_API_URL=
VITE_LEADERSHIP_API_URL=
VITE_ECOSYSTEM_API_URL=
VITE_PUBLICATIONS_API_URL=
VITE_MEDIA_COVERAGE_API_URL=
VITE_EVENTS_PAGE_API_URL=
```

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle (root base "/")
npm run build

# Preview production bundle locally
npm run preview
```

For GitHub Pages subpath builds (`VITE_BASE_PATH=/IPSO/`):

```bash
VITE_BASE_PATH=/IPSO/ npm run build
```

---

## Verification Summary

- **Production Build:** `npm run build` passes cleanly (`vite build`).
- **Multi-Viewport Browser Verification (`http://localhost:5174/`):**
  - Verified all active pages (`/`, `/about`, `/membership`, `/insights`, `/events`, `/contact`) across **Desktop (`1440x900`)**, **Tablet (`768x1024`)**, and **Mobile (`390x844`)** with zero horizontal overflow (`scrollWidth <= innerWidth`), zero console errors, and zero failed network requests.
  - Verified all **17 internal route & `#hash` links**, all in-page `PageCapsules` anchors, external links (`rel="noopener noreferrer"`), and `mailto:` enquiry flows.
