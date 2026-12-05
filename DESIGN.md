# DESIGN.md — Soothing Bubblegum Design System

This document defines the visual language, centralized CSS tokens, responsive rules, and reusable UI components used across the portfolio, adapted from the Google Stitch **Soothing Bubblegum** design (`projects/17816172471403087226`).

---

## 1. Design Philosophy

- **Aesthetic:** *Soothing Bubblegum / Pop Neo-Sticker Editorial* — pairs crisp QA/engineering rigor with playful, approachable confectionery warmth.
- **Tactile Depth:** Instead of blurry drop shadows, interactive badges, buttons, and cards use **hard offset shadows** (`pop-shadow`, `pop-card-shadow`) and crisp `1px–2px` borders.
- **Centralized Tokens:** Every color, spacing scale, border radius, and shadow lives in `frontend/src/styles/tokens.css` as CSS custom properties and is mapped to Tailwind v4 utilities inside `frontend/src/app/globals.css`. Components must reference semantic tokens (e.g., `bg-marshmallow`, `text-bubblegum-pink`, `border-outline-variant`) rather than raw hex values.

---

## 2. Color Palette

Defined in `frontend/src/styles/tokens.css`:

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-marshmallow` | `#fff7f9` | Main page canvas & header glass surface |
| `--color-surface` / `--color-surface-bright` | `#fff9fa` | Base surface background |
| `--color-surface-container-low` | `#fff5f7` | Alternating full-bleed section background |
| `--color-surface-container` | `#faebef` | Recessed pill & card media backdrop |
| `--color-surface-container-lowest` | `#ffffff` | Elevated white cards & secondary buttons |
| `--color-surface-container-highest` | `#eed5dc` | Default card offset shadow color |
| `--color-on-surface` | `#2b1c20` | Primary headings & high-contrast ink text |
| `--color-on-surface-variant` | `#5e474c` | Supporting body text & muted nav links |
| `--color-primary` | `#d96580` | Primary inline highlights |
| `--color-bubblegum-pink` | `#e06d88` | Primary CTAs, borders, active accents & pop shadows |
| `--color-bubblegum-hot` | `#cb5672` | High-contrast pink badge text |
| `--color-bubblegum-light` | `#fce7f3` | Highlight pills, hover washes & decorative orbs |
| `--color-secondary` | `#2e7d62` | Mint accent border & status ring |
| `--color-secondary-container` | `#c9f3e4` | Mint status badge background |
| `--color-on-secondary-container` | `#185843` | Mint badge text |
| `--color-outline` | `#a08187` | Neutral badge border |
| `--color-outline-variant` | `#eecfd5` | Hairline dividers & default card/button borders |

---

## 3. Typography

Loaded via `next/font/google` in `frontend/src/app/layout.js` and mapped in `globals.css`:

| Role | Font Family | Tailwind Utility | Usage |
| :--- | :--- | :--- | :--- |
| Display & Headings | `Bricolage Grotesque` (400–800) | `font-display` | Brand title, Hero `<h1>`, section headings |
| Body & Prose | `Plus Jakarta Sans` (400–700) | `font-body-md`, `font-body-lg` | Bio copy, descriptions |
| Labels & Tags | `JetBrains Mono` (500–700) | `font-label-md`, `font-label-sm` | Nav links, CTA labels, sticker pills, stat bar |

---

## 4. Spacing, Border Radius & Shadows

- **Margins:** `1.25rem` on mobile (`px-margin-mobile`), `3rem` on tablet/desktop (`md:px-margin`), constrained inside `max-w-7xl`.
- **Border Radius:** Pills use `rounded-full` (`9999px`), cards use `rounded-2xl` / `rounded-3xl`, inline text highlights use `rounded-md`.
- **Favicon:** Custom Soothing Bubblegum monogram badge at `frontend/src/app/icon.svg` (`#e06d88` badge, `#cb5672` offset shadow, white `SA` lettering).
- **Shadows (in `globals.css`):**
  - `.pop-shadow`: `4px 4px 0px #e06d88` (primary CTAs & floating stickers)
  - `.pop-shadow-sm`: `2.5px 2.5px 0px #e06d88` (navbar CTA, secondary buttons, badges)
  - `.pop-shadow-mint`: `4px 4px 0px #2e7d62` (mint guarantee sticker)
  - `.pop-card-shadow`: `6px 6px 0px #eed5dc` → transitions to `8px 8px 0px #e06d88` on hover
- **Interactive Motion & Spring Physics (in `tokens.css` & `globals.css`):**
  - `--ease-spring`: `cubic-bezier(0.34, 1.56, 0.64, 1)` used by `.spring-card` (`translateY(-4px)` hover lift) and `.tag-pop` (`translateY(-2px) rotate(-1.5deg)` tag micro-tilt).
  - `.animate-sticker-pop`: 380ms bounce-wiggle triggered when clicking Hero stickers (`InteractiveSticker`).
  - `html[data-motion-paused="true"]`: Freezes ambient/hover animations when the visitor clicks `Pause motion` (`MotionToggle`).

---

## 5. Responsive Design Rules

Following our decision to adapt the **Soothing Bubblegum** theme consistently across all viewports:
- **Mobile (`< 640px` / `< 768px`):** Single-column stacked layout, `px-margin-mobile` (`1.25rem`) horizontal padding, collapsible mobile drawer menu in `Header.js`, and hidden floating corner stickers on very small viewports (`hidden sm:flex`) so the portrait never overflows horizontally.
- **Tablet (`768px – 1023px`):** Expands horizontal padding to `md:px-margin` (`3rem`), keeps mobile drawer toggle up to `lg` (`1024px`) so nav links never wrap awkwardly.
- **Desktop (`>= 1024px`):** Full inline navigation in `Header.js`, 12-column Hero grid (`lg:col-span-7` copy + `lg:col-span-5` portrait card).

---

## 6. Reusable Components

| Component | Path | Purpose |
| :--- | :--- | :--- |
| `StickerBadge` | `src/components/ui/StickerBadge.js` | Pill sticker with `pink`, `section`, `mint`, `neutral`, and `lightPink` variants |
| `BubbleButton` | `src/components/ui/BubbleButton.js` | Primary/secondary pill button or Next.js `<Link>` with tactile hover/active press offset |
| `Icon` | `src/components/ui/Icon.js` | Lightweight inline SVG icon renderer (`arrowDown`, `arrowRight`, `northEast`, `menu`, `close`, `code`, `external`, `mail`, `phone`, `pause`, `play`) |
| `RevealBox` | `src/components/ui/RevealBox.js` | Scroll-triggered fade-up wrapper powered by `useRevealOnScroll` |
| `ParallaxLayer` | `src/components/ui/ParallaxLayer.js` | Pointer-reactive depth wrapper powered by `useMouseParallax` |
| `InteractiveSticker` | `src/components/ui/InteractiveSticker.js` | Click-to-pop, tilt-toggling button wrapper for Hero stickers |
| `MotionToggle` | `src/components/ui/MotionToggle.js` | Floating bottom-right `Pause motion` / `Resume motion` accessibility pill |
| `Header` | `src/components/layout/Header.js` | Fixed glassmorphic navbar with scroll progress bar, active section highlight, and responsive mobile drawer |
| `Footer` | `src/components/layout/Footer.js` | Bottom site bar with copyright and section anchor links |
| `PhilosophySection` | `src/components/sections/PhilosophySection.js` | Full-bleed `surface-container-low` section (`#vision`) with `border-y-2 border-outline-variant`, 4/8 column split, quote card, and 2 mindset pillar cards |
| `ProjectCard` | `src/components/ui/ProjectCard.js` | Reusable `rounded-3xl` card with `pink`/`mint` tone styling, corner emoji orb, `.pop-card-shadow`, category pill, arrow badge, and tech-stack tag chips |
| `SelectedWorksSection` | `src/components/sections/SelectedWorksSection.js` | `max-w-7xl` section (`#selected-works`) with responsive `md:flex-row` header + `2023 — 2025 Portfolio` badge, 2-column `ProjectCard` grid, and compact `Other Tools & Workflow` strip |
| `ResumeSection` | `src/components/sections/ResumeSection.js` | Full-bleed `surface-container-low` section (`#resume`) with `border-y-2 border-outline-variant`, 4/8 column experience role card (with `CURRENT` mint pill & date badge), and 3-column skills pillar row |
| `ContactSection` | `src/components/sections/ContactSection.js` | `max-w-7xl` section (`#contact`) with decorative corner `.bubble-gloss` orb, primary email pill, phone pill, external social buttons, and live mint availability badge |
