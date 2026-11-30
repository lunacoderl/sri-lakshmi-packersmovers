# Project State

## Project Name
Sri Lakshmi Packers & Movers — One-Page Business Website

## Description
A vibrant, modern, animation-rich, lead-generation-focused single-page website for **Sri Lakshmi Packers & Movers**, presenting packing and moving services across India with royal blue, orange, yellow, and crisp white branding.

## Tech Stack
- Frontend: React.js (`^19.1.0`), Vite (`^6.3.5`)
- Styling: Tailwind CSS v4 (`@tailwindcss/vite` `^4.1.7`)
- Animations: Framer Motion (`^12.12.1`) with `MotionConfig reducedMotion="user"`
- Icons: Lucide React (`^0.511.0`), React Icons (`^5.5.0`)
- Forms: React Hook Form (`^7.56.4`)
- Deployment: Static SPA bundle (`dist/`)

## Current Development Phase
Core one-page website built and production bundle verified (`vite build`); ready for real client photography, verified testimonials, and address confirmation.

## Completed Features
- Added `vercel.json` (Vite SPA rewrites & asset caching), `.gitignore`, and `README.md`.
- Responsive sticky `Navbar` with scroll transition, active-section scroll spy, hover underlines, mobile drawer, and custom SVG `BrandLogo`.
- `Hero` section with word-by-word H1 reveal, parallax glows, animated SVG container truck & route illustration, floating location/box cards, and verified phone CTAs (`9133390200`, `7730049143`).
- `About` section with bottom-up placeholder reveal, orange highlights, animated underline, direct coordinator card (`I. Bangar Raju`), and 4-item Trust Strip.
- `Services` section with 6 service cards, hover lift/zoom, animated gradient borders, and click-to-prefill Contact quote flow.
- `Gallery` section with category filters (`All | Packing | Transportation | Household | Trucks`), masonry layout, hover overlays, and keyboard-accessible Lightbox.
- `Testimonials` section with 3-card desktop / 1-card mobile auto-carousel (pauses on hover) using honest placeholder slots (`Awaiting Verified Client Review`).
- `FAQ` section with 7 single-open accordion items and provisional flags where client policy confirmation is needed.
- `Contact` section with verified business info, All-India coverage details (no fake map), Indian 10-digit mobile validation via React Hook Form, and pre-filled WhatsApp enquiry handoff.
- `Footer` with 4-column layout, Privacy Policy modal, and verified contacts.
- `FloatingButtons` fixed bottom-right stack (Call Now dual-number popover, WhatsApp pre-filled quote, Scroll to Top).
- SEO metadata, Open Graph, `MovingCompany` JSON-LD, `public/robots.txt`, and `public/sitemap.xml`.

## In Progress
- None

## Known Limitations
- Visual media uses bespoke `PhotoPlaceholder` slots and inline SVG illustrations per user request ("dont generate images as i'll provide them later for just use placeholders").
- Testimonials, provisional FAQ answers, and street address await confirmation from client `I. Bangar Raju`.
- Live headless Chrome DevTools inspection could not connect because Chrome remote debugging (`DevToolsActivePort`) was not active on the host.

## Known Bugs
- None observed in build

## Important Technical Decisions
- See `PROJECT_MEMORY/DECISIONS.md`.

## Current Incomplete Work
- Replace placeholder image slots with genuine client photos once supplied.
- Connect enquiry form to EmailJS / Formspree / backend endpoint if email delivery alongside WhatsApp is desired.
