# IT4Everyone redesign — Studio-715, December 2026

Approved design preview: https://claude.ai/artifact/6X8w3Tq2yU7VBHhqUk81Ne

## What changed
- **New look:** an opener (the logo draws itself and the dot pulses, once per visit), a full-width hero photo with the text underneath, white/blue sections with charcoal (#1C1E22) accents, Plus Jakarta Sans headlines with Inter body text, pill buttons with an arrow chip, and a sticky back-to-top.
- **Header:** the exact logo, phone, Shop now, Get a quote and Menu (full-screen menu). Clicking the logo replays the opener.
- **Homepage sections** (`app/page.tsx`): Hero → TrustBar → AboutCollage → ProductGrid → ServicesSection (stacking cards) → StatsBand → WhyUsSection → B2BSection → ContactSection.
- **Motion:** `components/HomeMotion.tsx` (homepage), `components/site/Reveals.tsx` (headline reveals on any page) and `components/site/SmoothScroll.tsx` (Lenis smooth scrolling). Everything is switched off for visitors who prefer reduced motion.
- **Styles:** `app/redesign.css`. Every rule is scoped under `.rd`, so inner pages keep their Tailwind styling.
- **Images:** product cut-outs (transparent WebP) are in `public/products/`, and the hero image is `public/hero-laptop.webp`. The original AVIFs are untouched and still referenced in `lib/data.ts`.
- **Fonts:** self-hosted via `@fontsource-variable` (no Google Fonts call at build time).
- **Unchanged behaviour:** the Web3Forms enquiry form (same access key), the "Add +" quote cart, all Shopify links, and all inner pages and PDFs.

## New dependencies
gsap 3.12.5, lenis 1.1.13, @fontsource-variable/inter, @fontsource-variable/plus-jakarta-sans
