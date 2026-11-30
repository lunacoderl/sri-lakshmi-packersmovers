# Architecture

## Overview
Single-page React application built with Vite and Tailwind CSS v4, designed for high-conversion lead generation for **Sri Lakshmi Packers & Movers** (All-India relocation services).

## Frontend Architecture
- **Entry**: `src/main.jsx` renders `src/App.jsx` wrapped in Framer Motion's `<MotionConfig reducedMotion="user">`.
- **Single-Page Layout**: `src/App.jsx` orchestrates smooth anchor-linked sections (`#home`, `#about`, `#services`, `#gallery`, `#testimonials`, `#faq`, `#contact`), a top scroll-progress indicator, and persistent floating conversion CTAs (`FloatingButtons`).
- **Data Separation**: Verified business details (`I. Bangar Raju`, `9133390200`, `7730049143`, All-India coverage) and structured section content live in `src/data/siteData.js`.
- **Interactive Lead Generation**:
  - Service cards can pre-select the requested service and scroll smoothly to the Contact quote form.
  - Contact form uses `react-hook-form` with Indian mobile validation (`^[6-9]\d{9}$`), shows clear feedback, and offers one-click pre-filled WhatsApp enquiry dispatch.

## Styling & Motion
- **Brand Palette**: Royal Blue (`#103783` / `#1D4ED8`), Vibrant Orange (`#F97316`), Golden Yellow (`#FACC15`), and crisp White (`#FFFFFF`) / Soft Warm Yellow (`#FEFCE8`) alternating section surfaces.
- **Motion**: Scroll-triggered reveals, hero word-by-word entrance, floating boxes, parallax geometric accents, testimonial carousel, smooth FAQ accordion, and lightbox modal — all honoring `prefers-reduced-motion`.

## SEO & Static Assets
- `index.html`: Title, meta description, keywords, Open Graph tags, and `MovingCompany` / `LocalBusiness` JSON-LD using only verified client data.
- `public/robots.txt` & `public/sitemap.xml`: Search engine indexing configuration.
