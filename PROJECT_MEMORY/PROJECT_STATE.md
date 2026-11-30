# Project State

## Project Name
Sri Lakshmi Packers & Movers — One-Page Business Website

## Description
A vibrant, modern, animation-rich, lead-generation-focused single-page website for **Sri Lakshmi Packers & Movers** (`Collector Office Jn., Vizianagaram` • `All over India`), featuring the official logo and 26 genuine packing, truck, household, and office photographs displayed uncropped with full-screen viewing.

## Tech Stack
- Frontend: React.js (`^19.1.0`), Vite (`^6.3.5`)
- Styling: Tailwind CSS v4 (`@tailwindcss/vite` `^4.1.7`)
- Animations: Framer Motion (`^12.12.1`) with `MotionConfig reducedMotion="user"`
- Icons: Lucide React (`^0.511.0`), React Icons (`^5.5.0`)
- Forms: React Hook Form (`^7.56.4`)
- Deployment: Vercel (`vercel.json` configured for Vite SPA routing)

## Current Development Phase
Real client logo & 26 work/office photos integrated without cropping; production bundle verified (`vite build`).

## Completed Features
- Added `vercel.json` (Vite SPA rewrites & asset caching), `.gitignore`, and `README.md`.
- Integrated `/logo.png` into `Navbar` (`BrandLogo.jsx`), `Footer`, and `index.html` favicon/OG tags.
- `Hero` section with uncropped auto-advancing showcase slider, full-screen zoom modal, word-by-word H1 reveal, and verified phone CTAs (`9133390200`, `7730049143`).
- `About` section with office interior featured photo (`/0f90fd95-befb-4d72-96e8-fcfb2aa05630.jpg`), Vizianagaram storefront inset (`/09cbed76-8fd4-4805-b129-52591234ce2e.jpg`), full-screen zoom, coordinator card (`I. Bangar Raju`), and 4-item Trust Strip.
- `Services` section with 6 service cards using uncropped `object-contain` real photos, full-screen preview modal, and click-to-prefill Contact quote flow.
- `Gallery` section displaying all 26 real work & office photos in natural-aspect CSS masonry (`0%` cropping), category filters (`All | Packing | Household | Trucks | Transportation | Office & Brand`), `View All 26 Real Work Photos` toggle, and full-screen Lightbox.
- `Testimonials` section with 3-card desktop / 1-card mobile auto-carousel using `Awaiting Verified Client Review` slots.
- `FAQ` section with 7 single-open accordion items.
- `Contact` & `Footer` with verified `Collector Office Jn., Vizianagaram` office location, All-India coverage, React Hook Form validation, and pre-filled WhatsApp enquiry handoff.
- `FloatingButtons` fixed bottom-right stack (Call Now dual-number popover, WhatsApp, Scroll to Top).

## In Progress
- Pushing updated assets and components to `origin/main`.

## Known Limitations
- Testimonials and provisional FAQ answers await final client confirmation from `I. Bangar Raju`.

## Known Bugs
- None observed in build

## Important Technical Decisions
- See `PROJECT_MEMORY/DECISIONS.md`.

## Current Incomplete Work
- Deploy via Vercel from GitHub repo `lunacoderl/sri-lakshmi-packersmovers`.
