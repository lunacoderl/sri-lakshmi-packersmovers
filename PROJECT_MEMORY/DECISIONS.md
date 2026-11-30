# Technical Decisions

## 2026-11-30 — Genuine Content & Anti-Fabrication Compliance
- **Decision**: Do not invent fake customer testimonials, ratings, street addresses, or embedded Google Maps.
- **Reason**: Per the implementation plan, genuine reviews and a confirmed business address must come from the client (I. Bangar Raju).
- **Impact**: Testimonials section renders the interactive 3-card carousel using verified service-delivery highlights / ready-for-client-review cards clearly marked as awaiting client-approved reviews, plus a direct WhatsApp feedback/reference CTA. Contact section showcases an India-wide service coverage visual instead of a fake address map.

## 2026-11-30 — Tailwind CSS v4 + Framer Motion Stack
- **Decision**: Use React 19/Vite + Tailwind CSS v4 (`@tailwindcss/vite`) + `framer-motion` + `react-hook-form` + `lucide-react` + `react-icons`.
- **Reason**: Matches the recommended technology stack in the implementation plan while enabling modern CSS custom properties and smooth hardware-accelerated animations with `MotionConfig reducedMotion="user"`.

## 2026-11-30 — Bespoke Placeholder Visuals (No Generated Images)
- **Decision**: Build reusable `PhotoPlaceholder.jsx` slots and custom inline SVG hero truck artwork instead of AI-generated images.
- **Reason**: User explicitly requested placeholder visuals so they can drop in genuine client photographs later.
- **Impact**: `PhotoPlaceholder` supports passing an `imageSrc` prop later (with graceful fallback), making photo replacement a one-line update per slot in `src/data/siteData.js`.

## 2026-11-30 — Real Photos Integrated With Zero Cropping (`object-contain` & Natural Masonry)
- **Decision**: Render `/logo.png` and all 26 genuine `.jpg` photos in `public/` using `object-contain` stages, natural-aspect CSS masonry columns, and full-screen modals (`Hero`, `About`, `Services`, `Gallery`).
- **Reason**: User supplied real photos in `public/` and explicitly requested utilizing every image wisely without cropping, with full-screen viewing support.
- **Impact**: Zero image edges are cropped on portrait, square, or wide banners; verified branch location `Collector Office Jn., Vizianagaram` from storefront banners is surfaced in Contact, Footer, and JSON-LD.
