# Changelog

All changes to this project are recorded here in reverse-chronological order.
This file is append-only — do not rewrite or remove previous entries.

---

## 2026-12-05 13:45

### Task
Update the contact mobile number from `9133390200` to `9133990200`, rebuild, and push for deployment.

### Result
Updated `phone1`, `whatsappNumber`, FAQ copy, SEO metadata/JSON-LD, `README.md`, and current project state docs from `9133390200` to `9133990200`.

### Files Modified
- `src/data/siteData.js` — updated `phone1` to `'9133990200'`, `whatsappNumber` to `'919133990200'`, and FAQ answers (`faq-2`, `faq-5`, `faq-6`).
- `index.html` — updated meta description and `MovingCompany` JSON-LD `telephone` to `+91-9133990200`.
- `README.md` — updated Phone Number to `+91 9133990200`.
- `PROJECT_MEMORY/ARCHITECTURE.md`, `PROJECT_MEMORY/PROJECT_STATE.md`, `PROJECT_MEMORY/CHANGELOG.md`

### Testing
- Verified zero remaining `9133390200` occurrences in `src/`, `index.html`, and `README.md`.
- `npm run build` (`vite build`) verified cleanly.

### Next Step
Ensure Vercel auto-deploys from `origin/main` (or trigger redeploy in Vercel dashboard since `vercel` CLI is not installed locally).

---

## 2026-11-30 19:18

### Task
Remove secondary phone number (`+91 7730049143` / `phone2`) across the website, SEO metadata, documentation, and floating call button.

### Result
Removed all references to `7730049143` and `phone2` from application code, metadata, and `README.md`, keeping `+91 9133390200` as the sole direct contact number and simplifying `FloatingButtons.jsx` to a one-tap `tel:9133390200` action.

### Files Modified
- `src/data/siteData.js` — removed `phone2` from `BUSINESS_INFO` and updated FAQ answers (`faq-2`, `faq-5`, `faq-6`).
- `src/components/Hero.jsx` — switched floating Pan-India Network badge number to `BUSINESS_INFO.phone1`.
- `src/components/About.jsx` — removed `phone2` button from coordinator card.
- `src/components/Contact.jsx` — updated heading to `Phone Number` and removed `phone2` link.
- `src/components/Footer.jsx` — removed `phone2` link and Privacy Policy modal reference.
- `src/components/FloatingButtons.jsx` — replaced dual-number popover with direct one-tap `tel:9133390200` call link.
- `index.html` — removed `7730049143` from meta description and `MovingCompany` JSON-LD `telephone`.
- `README.md` — removed `+91 7730049143`.
- `PROJECT_MEMORY/ARCHITECTURE.md`, `PROJECT_MEMORY/PROJECT_STATE.md`, `PROJECT_MEMORY/CHANGELOG.md`

### Testing
- Verified zero remaining occurrences of `7730049143` or `phone2` in `src/`, `index.html`, and `README.md`.
- `npm run build` (`vite build`) verified cleanly.

### Next Step
Verify updated site on Vercel deployment.

---

## 2026-11-30 16:28

### Task
Set the Vizianagaram office interior image (`/0f90fd95-befb-4d72-96e8-fcfb2aa05630.jpg`) as the primary featured photo in the About section (`About.jsx`), uncropped with full-screen zoom.

### Result
Updated `src/components/About.jsx` so `/0f90fd95-befb-4d72-96e8-fcfb2aa05630.jpg` renders as the main uncropped image in the About section while preserving the storefront inset (`/09cbed76-8fd4-4805-b129-52591234ce2e.jpg`) and full-screen modal viewer.

### Files Modified
- `src/components/About.jsx` — switched main image slot & fullscreen trigger to `/0f90fd95-befb-4d72-96e8-fcfb2aa05630.jpg`.
- `PROJECT_MEMORY/CHANGELOG.md`
- `PROJECT_MEMORY/PROJECT_STATE.md`

### Testing
- `npm run build` (`vite build`) verified cleanly after edit.

### Next Step
Verify live preview on Vercel once deployed.

---

## 2026-11-30 16:19

### Task
Integrate `/logo.png` and all 26 real `.jpg` photographs added to `public/` across Hero, About, Services, Gallery, Contact, and Footer without cropping any images, and support full-screen image viewing.

### Result
Inspected all 27 image files in `public/` and mapped 100% of them across the site using `object-contain` / natural-aspect masonry framing (`0%` cropping) and full-screen modal viewers on Hero, About, Services, and Gallery. Also surfaced the branch location (`Collector Office Jn., Vizianagaram`) verified directly from the client's office storefront photos.

### Files Modified
- `index.html` — set `/logo.png` favicon & OG image and added verified `Collector Office Jn., Vizianagaram` PostalAddress to JSON-LD.
- `src/data/siteData.js` — mapped `logoSrc`, `bannerSrc`, `HERO_SHOWCASE_SLIDES`, `SERVICES_LIST` images, and all 26 photos into `GALLERY_ITEMS` (`Packing`, `Household`, `Trucks`, `Transportation`, `Office & Brand`).
- `src/components/BrandLogo.jsx` — replaced SVG emblem with uncropped `/logo.png` inside a crisp pill badge.
- `src/components/Hero.jsx` — replaced vector truck placeholder with an interactive uncropped showcase slider + full-screen zoom modal.
- `src/components/About.jsx` — integrated real household packing & Vizianagaram storefront photos with click-to-fullscreen preview.
- `src/components/Services.jsx` — replaced placeholders with real service photos using `object-contain` stages + full-screen zoom modal.
- `src/components/Gallery.jsx` — switched to natural-aspect CSS masonry columns (`columns-2 lg:columns-3`, `0%` cropping), `Show All 26 Photos` toggle, and full-screen Lightbox.
- `src/components/Contact.jsx` — updated location details to `Collector Office Jn., Vizianagaram` + `All over India`.
- `src/components/Footer.jsx` — updated branch address & privacy modal details.
- `PROJECT_MEMORY/*` — updated project state, decisions, test status, and changelog.

### Testing
- Verified all 27 images in `public/` are referenced in `src/data/siteData.js` (0 missing).
- `npm run build` (`vite build`): **Passed** in 11.51s (2048 modules).

### Next Step
Push updated code & `public/` assets to `origin/main` and deploy on Vercel.

---

## 2026-11-30 16:02

### Task
Add `vercel.json`, `.gitignore`, and `README.md`, initialize Git repository, and push to `https://github.com/lunacoderl/sri-lakshmi-packersmovers.git`.

### Result
Created deployment config (`vercel.json`), ignore rules (`.gitignore`), and project documentation (`README.md`); initialized Git repository on `main`, committed 34 files (`f4c1786`), and pushed `main` to `https://github.com/lunacoderl/sri-lakshmi-packersmovers.git` as collaborator `lunacoderj`.

### Testing
- `git push -u origin main` succeeded (`* [new branch] main -> main`, tracking `origin/main`).

### Files Created
- `vercel.json` — Vite SPA rewrite & immutable `/assets/` cache headers for Vercel deployment
- `.gitignore` — excludes `node_modules/`, `dist/`, `.env*`, `.vercel`, logs, and IDE/OS artifacts
- `README.md` — project overview, verified business info, tech stack, folder structure, and setup instructions

### Files Modified
- `PROJECT_MEMORY/CHANGELOG.md`
- `PROJECT_MEMORY/PROJECT_STATE.md`

### Next Step
Verify remote push status on `origin/main` and deploy on Vercel if needed.

---

## 2026-11-30 15:57

### Task
Implement the complete one-page React + Vite website for Sri Lakshmi Packers & Movers with placeholder visuals (no generated images) and verify production build.

### Result
Built the complete responsive single-page application in `c:\Users\user\Desktop\Projects\sri-lakshmi-packers` across all 9 requested sections plus floating CTAs, SEO files, and top scroll-progress bar. Production bundle built cleanly via `npm run build`.

### Files Created
- `package.json`
- `vite.config.js`
- `index.html`
- `public/robots.txt`
- `public/sitemap.xml`
- `src/index.css`
- `src/main.jsx`
- `src/App.jsx`
- `src/data/siteData.js`
- `src/components/BrandLogo.jsx`
- `src/components/PhotoPlaceholder.jsx`
- `src/components/Navbar.jsx`
- `src/components/Hero.jsx`
- `src/components/About.jsx`
- `src/components/Services.jsx`
- `src/components/Gallery.jsx`
- `src/components/Testimonials.jsx`
- `src/components/FAQ.jsx`
- `src/components/Contact.jsx`
- `src/components/Footer.jsx`
- `src/components/FloatingButtons.jsx`

### Files Modified
- `PROJECT_MEMORY/DECISIONS.md` — recorded decision to use reusable `PhotoPlaceholder` components and custom SVG illustrations instead of generated images.
- `PROJECT_MEMORY/PROJECT_STATE.md` — updated completed features, tech stack versions, and known limitations.
- `PROJECT_MEMORY/CURRENT_TASK.md` — marked implementation steps complete.
- `PROJECT_MEMORY/NEXT_STEPS.md` — updated post-build handoff steps.
- `PROJECT_MEMORY/TEST_STATUS.md` — recorded `npm run build` pass and Chrome DevTools connection limitation.

### Code Changes
- Configured Tailwind CSS v4 theme tokens (`royal`, `saffron`, `gold`) and Outfit / Plus Jakarta Sans typography in `src/index.css` and `index.html`.
- Centralized verified business contact details (`I. Bangar Raju`, `9133390200`, `7730049143`, `All over India`, `Safe and secure delivery`), services, gallery slots, testimonial review slots, and FAQs in `src/data/siteData.js`.
- Built reusable `PhotoPlaceholder` component supporting future `imageSrc` drop-in replacement with automatic fallback.
- Wired `Services` → `Contact` service pre-selection and `react-hook-form` Indian mobile regex validation (`/^[6-9]\d{9}$/`) with instant pre-filled WhatsApp dispatch.

### Dependencies
- Installed `react`, `react-dom`, `framer-motion`, `lucide-react`, `react-icons`, `react-hook-form`, `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`.

### Testing
- `npm run build` (`vite build`) passed in 14.28s, bundling 2049 modules into `dist/`.
- Automated Chrome DevTools browser verification could not connect (`DevToolsActivePort` ENOENT on host Chrome).

### Next Step
Preview locally with `npm run dev` in a browser, drop genuine photos into `public/images/` or `public/gallery/` via `imageSrc` props, and replace provisional testimonials/address once confirmed by the client.

---

## 2026-11-30 15:48

### Task
Project memory initialization and initial project setup for Sri Lakshmi Packers & Movers one-page website.

### Result
Created `c:\Users\user\Desktop\Projects\sri-lakshmi-packers\PROJECT_MEMORY\` and initialized core engineering memory files prior to building the React + Vite application.

### Files Created
- `PROJECT_MEMORY/PROJECT_STATE.md`
- `PROJECT_MEMORY/CHANGELOG.md`
- `PROJECT_MEMORY/CURRENT_TASK.md`
- `PROJECT_MEMORY/NEXT_STEPS.md`
- `PROJECT_MEMORY/ARCHITECTURE.md`
- `PROJECT_MEMORY/UI_STRUCTURE.md`
- `PROJECT_MEMORY/DECISIONS.md`
- `PROJECT_MEMORY/TEST_STATUS.md`

### Code Changes
- Initialized project memory baseline before scaffolding `package.json`, assets, and React components.

### Next Step
Install npm dependencies (`tailwindcss`, `@tailwindcss/vite`, `framer-motion`, `lucide-react`, `react-icons`, `react-hook-form`), generate brand/logistics imagery, and build all website sections.
