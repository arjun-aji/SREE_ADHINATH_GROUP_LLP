# SREE ADHINATH GROUP LLP — Travel & Tour Solutions

Static 6-section full-screen scrollable single-page website built with **Astro**, **TypeScript**, **scoped plain CSS with design tokens**, **self-hosted fonts (`@fontsource`)**, and **GSAP + ScrollTrigger**.

## Quick Start

```bash
npm install
npm run dev
```

Build static output (`./dist`) and run type checking:

```bash
npm run check
npm run build
npm run preview
```

## 6-Page Structure

1. **Page 1 — Home (`#home`)**: Two-column Hero (`Travel & Tour Solutions`, lagoon + floating sunset plane-wing collage) and full-width neumorphic overview bar linking to **Cloud to Cloud Travel and Tours** and **Gayathri Forex Services**.
2. **Page 2 — Services (`#services`)**: `Our Services` 3×2 neumorphic card grid.
3. **Page 3 — Tours (`#tours`)**: `Discover Our Most Popular Tours` centered header + interactive 5-card fanned package deck (`Manali Trip`, `Munnar Trip`, `Nepal Trip`, `Lakshadweep Trip`, `Dubai Trip`, `Bali Trip`) with `Explore` buttons that prefill the enquiry form and `View More Tours` carousel arrows.
4. **Page 4 — Forex (`#forex`)**: `Gayathri Forex Services` intro, passport & currency photography, and 4 inset feature rows.
5. **Page 5 — About Us (`#about`)**: Plane-wing sunset photography, company overview, and `Our Vision` / `Our Promise` pillars.
6. **Page 6 — Contact Us (`#contact`)**: `Get in Touch` channels (`Phone`, `WhatsApp`, `Email`, `Varkala, Kerala, India`), neumorphic inset enquiry form, and copyright footer over a soft misty mountain horizon backdrop.

## Project Tree

```text
src/
├── assets/                  # Optimized photography (AVIF/WebP via astro:assets)
├── components/
│   ├── AboutSection.astro   # Page 5 — About Us
│   ├── BrandLogo.astro      # Mountain/wave mark + vertical divider + company lockup
│   ├── ContactSection.astro # Page 6 — Get in Touch + neumorphic enquiry form + footer
│   ├── ForexSection.astro   # Page 4 — Gayathri Forex Services
│   ├── Header.astro         # Sticky header with active scroll indicator & mobile drawer
│   ├── Hero.astro           # Page 1 — Hero + Cloud to Cloud / Gayathri Forex bar
│   ├── Icon.astro           # Inline rounded-stroke (1.65px) green SVG icon library
│   ├── Services.astro       # Page 2 — Our Services 3×2 grid + mountain backdrop
│   └── ToursSection.astro   # Page 3 — Tour Packages 4-card gallery
├── data/
│   ├── icons.ts             # IconName union type
│   ├── services.ts          # 6 services cards data
│   └── site.ts              # Copy, navigation, tours/forex/about/contact data, SEO
├── layouts/
│   └── Layout.astro         # Document shell, @fontsource imports, SEO, JSON-LD
├── pages/
│   └── index.astro          # Assembles the 6 scrollable pages
├── scripts/
│   └── animations.ts        # GSAP + ScrollTrigger text reveals, active nav, low-tier mode
└── styles/
    └── global.css           # Design tokens, .neu/.inset surfaces, .page-section framing
```

## Animation & Performance Setup

- **Compositor-only animations**: GSAP and CSS animate only `transform` and `opacity`. Hover elevation and sticky header shadows transition `::after` `opacity` instead of animating `box-shadow`.
- **Scroll-triggered text & nav tracking**: Each page section updates the active nav tab (`Home` → `Services` → `Tours` → `Forex` → `About` → `Contact`) via `ScrollTrigger`, while masked headings (`data-anim="text-line"`), paragraphs (`data-anim="text-fade"`), photos, and cards reveal cleanly via `ScrollTrigger.batch(..., { once: true })`.
- **No-FOUC, No-JS & Reduced-Motion safety**: Initial hidden states live in `global.css` under `html.has-js-anim:not(.is-revealed)`. With JS disabled or `prefers-reduced-motion: reduce`, content renders immediately with zero motion.
- **Low-tier adaptation**: Devices with `hardwareConcurrency <= 4`, `deviceMemory <= 4`, `saveData`, or `2g`/`3g` connections run shorter `16px` travel distances, `0.5s` durations, tighter staggers, and disable the hero floating loop.
# SREE_ADHINATH_GROUP_LLP
