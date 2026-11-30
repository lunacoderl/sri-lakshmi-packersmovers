# Sri Lakshmi Packers & Movers

A responsive, vibrant, animation-rich one-page business website for **Sri Lakshmi Packers & Movers**, built with React, Vite, Tailwind CSS v4, Framer Motion, and React Hook Form.

## Business Details
- **Business Name:** Sri Lakshmi Packers & Movers
- **Contact Person:** I. Bangar Raju
- **Phone Numbers:** `+91 9133390200` / `+91 7730049143`
- **Service Coverage:** All over India
- **Core Promise:** Safe and secure delivery

## Tech Stack
- **Frontend:** React 19 + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion (`MotionConfig reducedMotion="user"`)
- **Icons:** Lucide React & React Icons
- **Forms:** React Hook Form (with Indian 10-digit mobile validation & instant WhatsApp enquiry handoff)
- **Deployment:** Vercel (`vercel.json` configured for Vite SPA routing)

## Project Structure
```text
sri-lakshmi-packers/
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BrandLogo.jsx
│   │   ├── Contact.jsx
│   │   ├── FAQ.jsx
│   │   ├── FloatingButtons.jsx
│   │   ├── Footer.jsx
│   │   ├── Gallery.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── PhotoPlaceholder.jsx
│   │   ├── Services.jsx
│   │   └── Testimonials.jsx
│   ├── data/
│   │   └── siteData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── PROJECT_MEMORY/
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## Replacing Photo Placeholders
All visual slots use `src/components/PhotoPlaceholder.jsx` and can be swapped with genuine business photos by placing images in `public/images/` or `public/gallery/` and passing the `imageSrc` prop.
