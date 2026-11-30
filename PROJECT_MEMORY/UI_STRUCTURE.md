# UI Structure

## Pages & Routes
| Route | Page Component | Description |
|-------|----------------|-------------|
| `/`   | `App.jsx`      | Complete single-page website with 9 vertical sections + floating CTAs |

## Section & Component Map
1. `Navbar.jsx` — Sticky responsive header, custom SVG logo, active-section highlight, animated underline links, "Get a Free Quote" CTA, mobile drawer.
2. `Hero.jsx` — Full-width 2-column hero with badge, word-by-word animated H1, trust indicators, dual CTAs, animated truck & floating boxes, SVG delivery route line, parallax background shapes.
3. `About.jsx` — 2-column company overview with bottom-up image reveal, orange phrase highlights, animated heading underline, and 4-item horizontal Trust Strip.
4. `Services.jsx` — 6 service cards in 3-column responsive grid with hover lift, image zoom, animated border, and pre-fill quote action.
5. `Gallery.jsx` — Category filter tabs (`All | Packing | Transportation | Household | Trucks`), asymmetrical masonry grid, hover overlay, and full-screen Lightbox with keyboard/arrow navigation.
6. `Testimonials.jsx` — 3-card desktop / 1-card mobile auto-carousel with pause-on-hover and genuine-review-safe display awaiting verified client reviews.
7. `FAQ.jsx` — 7-question interactive single-open accordion with smooth height transition and `+`/`-` morph.
8. `Contact.jsx` — 2-column layout: verified contact info & All-India coverage card (no fabricated map) + validated React Hook Form quote request with WhatsApp handoff.
9. `Footer.jsx` — Deep royal-blue 4-column footer with quick links, services, verified phone numbers, copyright, and privacy note.
10. `FloatingButtons.jsx` — Fixed bottom-right stack: Call Now (with dual-number popover), WhatsApp pre-filled chat, and Scroll-to-Top button.
