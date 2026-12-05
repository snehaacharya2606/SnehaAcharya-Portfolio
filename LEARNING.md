# LEARNING.md — Full-Stack Learning Guide

This file is a continuously updated learning reference for everything **actually implemented** in this project. Every concept, custom hook, and Tailwind pattern is explained in plain language with real code from the repository.

---

## Table of Contents
1. [Frontend Concepts (React & Next.js)](#1-frontend-concepts-react--nextjs)
2. [Tailwind CSS & Design System Concepts](#2-tailwind-css--design-system-concepts)
3. [Custom Hooks Documentation](#3-custom-hooks-documentation)
4. [Backend Concepts (NestJS)](#4-backend-concepts-nestjs)
5. [General Architecture Concepts](#5-general-architecture-concepts)

---

## 1. Frontend Concepts (React & Next.js)

### 1.1 Next.js App Router (`layout.js` and `page.js`)
1. **Concept:** File-based Routing, Root Layout, and Page Entry Points in Next.js App Router.
2. **Purpose:** Gives every page a shared outer shell (fonts, header, footer) without repeating that code on every route.
3. **Problem:** Without a shared layout, adding a new page later would force us to copy-paste the `<header>`, `<footer>`, and Google Fonts setup into every file.
4. **Implementation:** `frontend/src/app/layout.js` and `frontend/src/app/page.js`.
   ```javascript
   // frontend/src/app/layout.js (simplified)
   export default function RootLayout({ children }) {
     return (
       <html lang="en" className={`${bricolage.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}>
         <body>
           <Header />
           <main className="w-full pt-16 flex-1">{children}</main>
           <Footer />
         </body>
       </html>
     );
   }
   ```
5. **Line-by-line explanation:**
   - `{ children }` is a special React prop representing whatever page component matches the current URL (for `/`, Next.js passes `<HomePage />` from `app/page.js`).
   - `<Header />` stays pinned above `<main>`, and `<Footer />` stays pushed to the bottom because `body` uses `min-h-full flex flex-col` and `<main>` uses `flex-1`.
6. **Code example:**
   ```javascript
   function Layout({ children }) {
     return (
       <div>
         <nav>Top Bar</nav>
         <main>{children}</main>
       </div>
     );
   }
   ```
7. **Project connection:** `app/layout.js` wraps `app/page.js`, which currently renders `HeroSection`.
8. **Alternatives:** Rendering `<Header />` and `<Footer />` manually inside each page file (harder to maintain).
9. **Key takeaways:** Put UI that belongs on *every* page in `layout.js`; put page-specific content in `page.js`.

---

### 1.2 Server Components vs. Client Components (`"use client"`)
1. **Concept:** React Server Components (default in Next.js) vs. Client Components.
2. **Purpose:** Keep pages fast by running static UI on the server while opting into browser JavaScript only when interactivity or browser APIs are needed.
3. **Problem:** Browser features like `useState`, `onClick`, and `IntersectionObserver` do not exist on the server. Calling them in a Server Component throws an error.
4. **Implementation:**
   - Server Components (no directive): `HeroSection.js`, `Footer.js`, `StickerBadge.js`, `BubbleButton.js`, `Icon.js`, `page.js`.
   - Client Components (`"use client"` at line 1): `Header.js` (uses `useState` + `onClick` for mobile menu), `RevealBox.js`, and `useRevealOnScroll.js` (uses `useEffect`, `useRef`, and `window`).
5. **Line-by-line explanation:** Adding `"use client"` at the very top of a file tells Next.js to ship JavaScript for that component to the browser so hooks and click events work.
6. **Code example:**
   ```javascript
   "use client";
   import { useState } from "react";

   function ToggleButton() {
     const [open, setOpen] = useState(false);
     return <button onClick={() => setOpen(!open)}>{open ? "Close" : "Open"}</button>;
   }
   ```
7. **Project connection:** Notice how `HeroSection.js` itself remains a Server Component while wrapping animated blocks in `<RevealBox>` (a tiny Client Component). That keeps most of the Hero lightweight!
8. **Alternatives:** Marking the entire app `"use client"` (works, but ships unnecessary JavaScript to the browser).
9. **Key takeaways:** Keep components as Server Components by default; add `"use client"` only to files that use hooks (`useState`, `useEffect`) or browser events (`onClick`).

---

### 1.3 Components, Props, and Composition (`children`)
1. **Concept:** Reusable functional React components configured with props.
2. **Purpose:** Avoid duplicating JSX and Tailwind class strings across multiple badges, buttons, and icons.
3. **Problem:** Repeating long button styles (`rounded-full bg-bubblegum-pink text-white pop-shadow ...`) on every CTA makes edits error-prone.
4. **Implementation:** `frontend/src/components/ui/StickerBadge.js` and `frontend/src/components/ui/BubbleButton.js`.
   ```javascript
   // frontend/src/components/ui/StickerBadge.js
   function StickerBadge({ emoji, children, variant = "pink", className = "" }) {
     const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.pink;
     return (
       <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label-md text-xs font-bold tracking-wide ${variantClass} ${className}`}>
         {emoji ? <span aria-hidden="true">{emoji}</span> : null}
         <span>{children}</span>
       </div>
     );
   }
   ```
5. **Line-by-line explanation:**
   - `{ emoji, children, variant = "pink", className = "" }` destructures props with safe default values.
   - `VARIANT_CLASSES[variant]` looks up the color styling from a simple JavaScript object instead of messy `if/else` chains.
   - `{emoji ? <span>...</span> : null}` is **conditional rendering**: if no `emoji` prop is passed, nothing extra renders.
   - `children` renders whatever text or JSX you place between `<StickerBadge>...</StickerBadge>`.
6. **Code example:**
   ```javascript
   <StickerBadge emoji="🫧" variant="mint">ZERO BUGS VIBES</StickerBadge>
   ```
7. **Project connection:** Used in `HeroSection.js` for all three top status stickers and reusable in upcoming Philosophy/Projects sections.
8. **Alternatives:** Writing raw `<div>` tags everywhere (fast at first, painful to keep consistent later).
9. **Key takeaways:** Small components with a clear `variant` prop keep UI consistent and readable.

---

### 1.4 State & Event Handling (`useState` in `Header.js`)
1. **Concept:** Managing interactive UI state with `useState` and `onClick`.
2. **Purpose:** Lets users open and close the mobile navigation menu on smaller screens.
3. **Problem:** Standard HTML/CSS links cannot remember whether a mobile drawer is currently open or closed without state.
4. **Implementation:** `frontend/src/components/layout/Header.js`.
   ```javascript
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

   const handleCloseMenu = () => {
     setIsMobileMenuOpen(false);
   };
   ```
5. **Line-by-line explanation:**
   - `useState(false)` creates a boolean state variable starting as `false` (menu closed) and a setter function `setIsMobileMenuOpen`.
   - Clicking the hamburger `<button>` calls `setIsMobileMenuOpen(!isMobileMenuOpen)` to flip `true`/`false`.
   - React automatically re-renders `Header` when state changes, showing or hiding the mobile `<nav>` block and swapping `"menu"` / `"close"` icons.
   - Clicking any mobile nav link runs `onClick={handleCloseMenu}` so the drawer closes after navigating.
6. **Code example:**
   ```javascript
   const [isOpen, setIsOpen] = useState(false);
   return <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? "Hide" : "Show"}</button>;
   ```
7. **Project connection:** `Header.js` renders inside `app/layout.js` and keeps navigation usable on phones and tablets.
8. **Alternatives:** CSS-only checkbox hacks (harder to make accessible with `aria-expanded`).
9. **Key takeaways:** Never mutate a state variable directly; always call its setter (`setIsMobileMenuOpen`) so React knows to re-render.

---

### 1.5 Rendering Lists with `.map()` and `key`
1. **Concept:** Transforming arrays of data into JSX elements using `.map()`.
2. **Purpose:** Renders navigation links cleanly from `NAV_LINKS` and `FOOTER_LINKS` instead of hardcoding duplicate `<Link>` tags.
3. **Problem:** Repeating four nearly identical `<Link>` blocks makes adding or renaming a menu item tedious.
4. **Implementation:** `frontend/src/data/portfolioData.js`, `Header.js`, and `Footer.js`.
   ```javascript
   {NAV_LINKS.map((link) => (
     <Link key={link.href} href={link.href} className="...">
       <span>{link.emoji} {link.label}</span>
     </Link>
   ))}
   ```
5. **Line-by-line explanation:**
   - `.map()` loops over every item in `NAV_LINKS` and returns a `<Link>` element for each one.
   - `key={link.href}` gives React a unique, stable identifier for each item in the list.
6. **Code example:**
   ```javascript
   const tags = ["Playwright", "Next.js"];
   return tags.map((tag) => <span key={tag}>{tag}</span>);
   ```
7. **Project connection:** Powers both desktop and mobile nav lists in `Header.js` and links in `Footer.js`.
8. **Alternatives:** Writing each `<Link>` manually (repetitive).
9. **Key takeaways:** Always provide a unique `key` prop on the outermost element returned inside `.map()`.

---

### 1.6 Fonts & Images in Next.js (`next/font/google` & `next/image`)
1. **Concept:** Built-in font optimization (`next/font/google`) and image optimization (`next/image`).
2. **Purpose:** Loads `Bricolage Grotesque`, `Plus Jakarta Sans`, and `JetBrains Mono` without layout shift, and serves `sneha-portrait.jpg` sized properly for each screen.
3. **Problem:** Standard `<link>` font tags and plain `<img>` tags can cause text flashing (FOUT), slower loads, and layout jumps.
4. **Implementation:** `frontend/src/app/layout.js`, `frontend/src/data/portfolioData.js`, and `frontend/src/components/sections/HeroSection.js`.
   ```javascript
   // Static image import gives Next.js a content-hashed URL so replacing the image
   // file automatically busts browser and Next.js caches.
   import snehaPortrait from "../../public/images/sneha-portrait.jpg";
   ```
   ```javascript
   const bricolage = Bricolage_Grotesque({
     subsets: ["latin"],
     weight: ["400", "500", "600", "700", "800"],
     variable: "--font-bricolage",
   });
   ```
   ```javascript
   <Image
     src={portrait.src}
     alt={portrait.alt}
     fill
     priority
     sizes="(max-width: 1024px) 100vw, 40vw"
     className="object-cover"
   />
   ```
5. **Line-by-line explanation:**
   - `import snehaPortrait from "../../public/images/sneha-portrait.jpg"` lets Next.js bundle the image with a content hash (`/_next/static/media/...`). Unlike a plain string path like `"/images/sneha-portrait.jpg"`, overwriting the `.jpg` file updates the hash automatically instead of serving a stale cached image.
   - `variable: "--font-bricolage"` attaches a CSS variable onto `<html>` that Tailwind reads in `globals.css`.
   - `fill` tells `<Image>` to fill its parent `aspect-[3/4] relative` box.
   - `priority` tells Next.js to preload the Hero portrait immediately because it appears above the fold.
6. **Project connection:** Fonts flow from `layout.js` → `globals.css` (`@theme inline`) → every component's `font-display`, `font-body-md`, and `font-label-md` classes.
7. **Alternatives:** Raw `<img>` tags and `<link>` Google Fonts CDN tags.
8. **Key takeaways:** Use `next/font/google` for typography and `next/image` with `fill` inside a `relative` sized wrapper for responsive images.

---

### 1.7 Semantic HTML & Heading Hierarchy (`PhilosophySection.js`)
1. **Concept:** Using meaningful HTML tags (`<section>`, `<blockquote>`, `<article>`, `<h2>` → `<h3>`) instead of generic `<div>` tags everywhere.
2. **Purpose:** Improves accessibility for screen readers, enables in-page anchor navigation (`id="vision"` linked from `href="#vision"` in `Header.js`), and keeps heading levels logical.
3. **Problem:** Skipping heading levels (for example jumping from `<h1>` in `HeroSection` straight to `<h4>`) or wrapping quotes in plain `<p>` tags confuses assistive tools.
4. **Implementation:** `frontend/src/components/sections/PhilosophySection.js`.
   ```javascript
   <section id="vision" className="...">
     <h2 className="font-display font-bold text-2xl text-on-surface">{title}</h2>
     <blockquote className="...">{quote.text}</blockquote>
     <article key={pillar.id} className="...">
       <h3 className="...">{pillar.title}</h3>
     </article>
   </section>
   ```
5. **Line-by-line explanation:**
   - `id="vision"` creates a scroll target so clicking `🧠 Philosophy` in the navbar jumps directly to this section.
   - `<h2>` follows the single `<h1>` in `HeroSection.js`, and each pillar card uses `<h3>` under that `<h2>`.
   - `<blockquote>` semantically marks the featured philosophy statement as a quotation.
6. **Project connection:** Connects `NAV_LINKS` (`href: "#vision"`) in `portfolioData.js` and `Header.js` directly to `PhilosophySection.js`.
7. **Alternatives:** Using `<div>` and `<p>` for everything (looks identical visually, but loses accessibility and keyboard/screen-reader structure).
8. **Key takeaways:** Match visual font size with Tailwind classes (`text-2xl`, `text-xl`), and choose HTML tag levels (`h1` → `h2` → `h3`) for document structure.

---

### 1.8 Extracting Reusable Cards & Safe Text Highlighting (`ProjectCard.js`)
1. **Concept:** Splitting repeating card UI into its own component (`ProjectCard`) and formatting inline highlights safely with JSX instead of raw HTML injection.
2. **Purpose:** Keeps `SelectedWorksSection.js` focused on section layout while `ProjectCard.js` focuses strictly on rendering a single project item.
3. **Problem:** Placing four full project cards directly inside `SelectedWorksSection.js` creates hundreds of lines of duplicated JSX, and embedding `<strong>` tags inside data strings would require unsafe `dangerouslySetInnerHTML`.
4. **Implementation:** `frontend/src/components/ui/ProjectCard.js` and `frontend/src/components/sections/SelectedWorksSection.js`.
   ```javascript
   function renderHighlightedText(description, highlight) {
     if (!highlight || !description.includes(highlight)) {
       return description;
     }

     const [before, ...rest] = description.split(highlight);
     const after = rest.join(highlight);

     return (
       <>
         {before}
         <strong className="text-bubblegum-pink font-bold">{highlight}</strong>
         {after}
       </>
     );
   }
   ```
5. **Line-by-line explanation:**
   - `SelectedWorksSection` loops through `SELECTED_WORKS_DATA.projects` and renders `<ProjectCard project={project} />` for each entry.
   - `renderHighlightedText` splits the plain description string around `highlight` (like `"$25/month"`) and returns a React Fragment (`<>...</>`) with a styled `<strong>` element in the middle.
   - Inside `ProjectCard`, `tags.map(...)` renders a nested list of tech-stack pills for each card.
6. **Project connection:** `SELECTED_WORKS_DATA` in `portfolioData.js` feeds `SelectedWorksSection.js`, which passes each project object to `ProjectCard.js`.
7. **Alternatives:** Hardcoding 4 separate `<article>` blocks or storing raw HTML strings in data (harder to maintain and less safe).
8. **Key takeaways:** Keep data files as plain strings/arrays and let small helper functions format highlights cleanly in JSX.

---

### 1.9 Automatic JSX Transform (Why `import React` Isn't Needed)
1. **Concept:** Modern React's **Automatic JSX Transform** (introduced in React 17 and enabled by default in Next.js + React 19).
2. **Purpose:** Lets you write JSX (`<HeroSection />`, `<div className="...">`) in component files without manually adding `import React from "react"` at the top of every file.
3. **Problem:** Older React setups compiled JSX into `React.createElement(...)`, which crashed with `React is not defined` unless every JSX file imported `React`.
4. **Implementation:** `frontend/src/app/page.js`, `frontend/src/components/sections/HeroSection.js`, `frontend/src/components/layout/Header.js`, and `frontend/src/hooks/useRevealOnScroll.js`.
   ```javascript
   // frontend/src/app/page.js — No `import React` needed for JSX
   import HeroSection from "@/components/sections/HeroSection";

   export default function HomePage() {
     return (
       <div className="flex flex-col w-full">
         <HeroSection />
       </div>
     );
   }
   ```
   ```javascript
   // frontend/src/components/layout/Header.js — Import only the React hooks you use
   "use client";
   import { useState } from "react";
   ```
5. **Line-by-line explanation:**
   - When Next.js compiles `page.js`, it automatically injects React's internal JSX helper (`react/jsx-runtime`) for you.
   - `Header.js` and `useRevealOnScroll.js` only import named exports (`useState`, `useEffect`, `useRef`) from `"react"` because they call those hooks directly.
6. **Code example:**
   ```javascript
   // Valid React component in Next.js without `import React from "react"`
   function Greeting({ name }) {
     return <p>Hello, {name}!</p>;
   }
   ```
7. **Project connection:** Every component in `frontend/src/` uses React `19.3.0` (`package.json`) via this transform, keeping component imports clean and focused.
8. **Alternatives:** Writing `import React from "react"` manually in every file (still works, just unnecessary boilerplate today).
9. **Key takeaways:** You are still writing 100% React even without `import React from "react"`; only import hooks or utilities from `"react"` when a file directly calls them.

---

### 1.10 Next.js `<Link>` vs. HTML `<a>` for External & Protocol Links (`ContactSection.js`)
1. **Concept:** Knowing when to use Next.js `<Link>` vs. a standard HTML `<a>` tag.
2. **Purpose:** Uses client-side routing for in-app pages/anchors (`<Link>`) while letting the browser handle external websites, `mailto:`, and `tel:` links safely (`<a>`).
3. **Problem:** Wrapping `mailto:`, `tel:`, or third-party URLs in `<Link>` adds unnecessary router logic, whereas external links also need `rel="noopener noreferrer"` for tab security.
4. **Implementation:** `frontend/src/components/sections/ContactSection.js` vs. `Header.js`.
   ```javascript
   // Protocol links (mailto / tel) and external URLs use <a>
   <a href={`mailto:${email}`} className="...">
     <span>{email}</span>
   </a>

   <a href={social.href} target="_blank" rel="noopener noreferrer" className="...">
     <span>{social.label}</span>
   </a>
   ```
5. **Line-by-line explanation:**
   - `href="mailto:..."` and `href="tel:..."` tell the operating system to open the user's email client or phone dialer.
   - `target="_blank"` opens GitHub/LinkedIn in a new tab, and `rel="noopener noreferrer"` prevents the opened external tab from accessing your page's `window.opener` object.
6. **Project connection:** `Header.js` and `Footer.js` use `<Link>` for `#vision`, `#selected-works`, `#resume`, and `#contact`, while `ContactSection.js` uses `<a>` for `mailto:`, `tel:`, GitHub, and LinkedIn.
7. **Key takeaways:** Use `<Link>` for routes/anchors inside your Next.js app; use `<a>` for external sites (`target="_blank" rel="noopener noreferrer"`), `mailto:`, and `tel:`.

---

### 1.11 React Context for Global UI State (`MotionContext.js` & `MotionToggle.js`)
1. **Concept:** Sharing state across unrelated components using `createContext` and `useContext`.
2. **Purpose:** Lets the `MotionToggle` button pause or resume animations everywhere—both in CSS (`globals.css`) and in JavaScript hooks like `useMouseParallax`—without passing `isMotionPaused` as a prop through every component.
3. **Problem:** Without Context, we would have to store `isMotionPaused` in `layout.js` and pass it down manually into `HeroSection`, `ParallaxLayer`, `InteractiveSticker`, and every background bubble ("prop drilling").
4. **Implementation:** `frontend/src/context/MotionContext.js` and `frontend/src/components/ui/MotionToggle.js`.
   ```javascript
   // MotionContext.js (simplified)
   const MotionContext = createContext({
     isMotionPaused: false,
     toggleMotion: () => {},
   });

   export function MotionProvider({ children }) {
     const [isMotionPaused, setIsMotionPaused] = useState(false);
     // Syncs with OS prefers-reduced-motion and sets <html data-motion-paused="...">
     return (
       <MotionContext.Provider value={{ isMotionPaused, toggleMotion }}>
         {children}
       </MotionContext.Provider>
     );
   }

   export function useMotion() {
     return useContext(MotionContext);
   }
   ```
5. **Line-by-line explanation:**
   - `createContext(...)` creates a shared channel holding `isMotionPaused` and `toggleMotion`.
   - `MotionProvider` wraps the app in `app/layout.js` so every component inside `<body>` can read the current motion preference.
   - `useMotion()` is a tiny wrapper around `useContext(MotionContext)` so components can simply call `const { isMotionPaused, toggleMotion } = useMotion()`.
6. **Project connection:** `MotionProvider` wraps `app/layout.js`; `MotionToggle.js`, `useMouseParallax.js`, and `InteractiveSticker.js` consume `useMotion()`.
7. **Alternatives:** Passing `isMotionPaused` through props (messy across nested Server/Client boundaries).
8. **Key takeaways:** Use React Context when many distant components need the same global setting (such as theme or motion preferences).

---

## 2. Tailwind CSS & Design System Concepts

### 2.1 Utility-First CSS in Tailwind
1. **Concept:** Styling elements by composing small single-purpose classes directly in `className`.
2. **Purpose:** Lets us build layouts quickly without inventing hundreds of custom CSS class names.
3. **Problem:** Traditional CSS often grows hard to maintain when styles are scattered across many separate files and classes collide.
4. **Implementation:** Used across `Header.js`, `HeroSection.js`, `Footer.js`, `StickerBadge.js`, and `BubbleButton.js`.
   - Example: `flex flex-wrap items-center gap-4` creates a flex row that wraps onto new lines if space gets tight, vertically centers items, and adds `1rem` (`16px`) spacing between them.
5. **Common Utility Patterns Used:**
   - **Layout:** `flex`, `grid`, `grid-cols-1 lg:grid-cols-12`, `max-w-7xl mx-auto`
   - **Spacing:** `px-margin-mobile md:px-margin`, `py-10 md:py-20`, `gap-4`, `mb-5`
   - **Typography:** `font-display`, `font-extrabold`, `text-4xl sm:text-5xl lg:text-6xl`, `leading-[1.1]`
   - **Borders & Radii:** `rounded-full`, `rounded-3xl`, `border-2`, `border-bubblegum-pink`
   - **Interactive States:** `hover:border-bubblegum-pink`, `group` + `group-hover:translate-y-1` (animates a child icon when the parent button is hovered!)
6. **Key takeaways:** Start with simple utility classes for layout and spacing; extract a reusable React component (like `BubbleButton`) whenever you repeat the same combination.

---

### 2.2 Connecting CSS Variables to Tailwind v4 (`tokens.css` + `@theme inline`)
1. **Concept:** Centralized CSS Custom Properties mapped into Tailwind utilities using `@theme inline`.
2. **Purpose:** Keeps every hex color, margin, and font family in one single file (`src/styles/tokens.css`) while still letting you write clean Tailwind classes like `bg-bubblegum-pink` or `text-on-surface`.
3. **Problem:** Without `@theme inline`, you would either hardcode hex colors like `bg-[#e06d88]` everywhere or write separate raw CSS classes for every color.
4. **Implementation:** `frontend/src/styles/tokens.css` + `frontend/src/app/globals.css`.
   ```css
   /* tokens.css */
   :root {
     --color-bubblegum-pink: #e06d88;
   }

   /* globals.css */
   @theme inline {
     --color-bubblegum-pink: var(--color-bubblegum-pink);
   }
   ```
5. **Line-by-line explanation:**
   - `:root` defines the variable `--color-bubblegum-pink` globally in CSS.
   - Inside `@theme inline`, Tailwind v4 sees `--color-bubblegum-pink` and automatically generates utility classes: `bg-bubblegum-pink`, `text-bubblegum-pink`, `border-bubblegum-pink`, `decoration-bubblegum-pink`, etc.
6. **Project connection:** Every color and spacing token in `tokens.css` becomes available throughout the entire `frontend/src/` folder.
7. **Alternatives:** Hardcoding hex codes in JSX (violates centralized design system rules).
8. **Key takeaways:** Change a color once in `tokens.css`, and every Tailwind class using that token updates everywhere.

---

### 2.3 Responsive Breakpoints (`sm:`, `md:`, `lg:`)
1. **Concept:** Mobile-first responsive styling in Tailwind.
2. **Purpose:** Ensures one codebase adapts smoothly from phone (`390px`) to tablet (`768px`) to desktop (`1280px+`).
3. **Problem:** A 12-column hero row or 5-link horizontal navbar overflows or squishes on narrow phone screens.
4. **Implementation:** `HeroSection.js` and `Header.js`.
   ```javascript
   <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
     <RevealBox className="lg:col-span-7 ...">...</RevealBox>
     <RevealBox className="lg:col-span-5 ...">...</RevealBox>
   </div>
   ```
5. **Line-by-line explanation:**
   - **Unprefixed (`grid-cols-1`, `px-margin-mobile`):** Applies on *all* screen sizes first (mobile-first!).
   - **`sm:` (`>= 640px`):** Shows floating portrait stickers (`hidden sm:flex`) and larger headings (`sm:text-5xl`).
   - **`md:` (`>= 768px`):** Increases outer padding from `1.25rem` to `3rem` (`md:px-margin`) and vertical padding (`md:py-20`).
   - **`lg:` (`>= 1024px`):** Splits Hero into a 7/5 column desktop layout (`lg:grid-cols-12`) and swaps the mobile menu button (`lg:hidden`) for the full inline navbar (`hidden lg:flex`).
6. **Key takeaways:** Always design unprefixed classes for mobile first, then layer `sm:`, `md:`, and `lg:` overrides as screens get wider.

---

### 2.4 Custom CSS Utilities for Special Effects (`globals.css`)
1. **Concept:** Combining Tailwind utilities with custom CSS classes and `@keyframes`.
2. **Purpose:** Handles neo-sticker offset shadows (`.pop-shadow`), radial bubble gradients (`.bubble-gloss`), and floating animations (`.animate-bubble-float`) cleanly.
3. **Problem:** Complex multi-stop radial gradients and reusable keyframe animations are verbose and hard to read if stuffed into Tailwind arbitrary brackets.
4. **Implementation:** `frontend/src/app/globals.css`.
   ```css
   .pop-shadow {
     box-shadow: var(--shadow-pop);
   }
   ```
5. **Project connection:** `.pop-shadow` and `.pop-card-shadow` give buttons, stickers, and the portrait card their signature crisp offset look while pulling their values from `tokens.css`.
6. **Key takeaways:** Use Tailwind for 90% of layout/spacing/colors, and use clean named classes in `globals.css` for custom shadows, gradients, and keyframe animations.

---

### 2.5 Nested Asymmetric Grids & Variant Lookup Maps (`PhilosophySection.js`)
1. **Concept:** Combining a 12-column outer grid (`lg:col-span-4` + `lg:col-span-8`) with a nested 2-column card grid (`grid-cols-1 md:grid-cols-2`), plus styling variants via a lookup object.
2. **Purpose:** Keeps the left column focused on section context while giving the quote card full right-column width and placing the two pillar cards side by side underneath.
3. **Implementation:** `frontend/src/components/sections/PhilosophySection.js`.
   ```javascript
   const ICON_TONE_CLASSES = {
     pink: "bg-bubblegum-light border-outline-variant",
     mint: "bg-secondary-container/60 border-secondary/30",
   };
   ```
   ```javascript
   <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
     <RevealBox className="lg:col-span-4">...</RevealBox>
     <div className="lg:col-span-8 flex flex-col gap-6">
       <RevealBox>...</RevealBox>
       <RevealBox delayMs={200} className="grid grid-cols-1 md:grid-cols-2 gap-5">
         {pillars.map(...)}
       </RevealBox>
     </div>
   </div>
   ```
4. **Line-by-line explanation:**
   - `items-start` aligns both outer columns to the top edge instead of stretching the left column vertically.
   - Inside `lg:col-span-8`, `flex flex-col gap-6` stacks the quote card above the 2-column pillar grid with `1.5rem` vertical space.
   - `delayMs={200}` passes a staggered CSS `transitionDelay` to `RevealBox` so the pillar cards glide in slightly after the quote card.
   - `ICON_TONE_CLASSES[pillar.tone]` picks pink or mint badge styling cleanly from a plain JS object.
5. **Key takeaways:** Nesting `grid` inside a `flex-col` column lets editorial sections mix full-width callouts with multi-column card rows cleanly across mobile (`1 col`), tablet (`2 cols`), and desktop (`4 + 8 split`).

---

### 2.6 Multi-Element `group-hover` & Equal-Height Grid Cards (`ProjectCard.js`)
1. **Concept:** Coordinating hover animations across multiple child elements with Tailwind's `group` / `group-hover:` utilities, and aligning card footers using `h-full` + `flex-col justify-between`.
2. **Purpose:** Hovering anywhere on a project card smoothly scales its corner emoji orb, fills the arrow circle in bubblegum pink, highlights the title, and expands `.pop-card-shadow`—all at once.
3. **Implementation:** `frontend/src/components/ui/ProjectCard.js` and `frontend/src/components/sections/SelectedWorksSection.js`.
   ```javascript
   <article className="group bg-white p-6 sm:p-7 rounded-3xl ... flex flex-col justify-between min-h-[340px] h-full relative overflow-hidden">
     <div className="... group-hover:scale-110 transition-transform">{emoji}</div>
     ...
     <span className="... group-hover:bg-bubblegum-pink group-hover:text-white transition-all">...</span>
     <h3 className="... group-hover:text-primary transition-colors">{title}</h3>
     <div className="flex flex-wrap gap-2 pt-3 border-t ...">{/* tech tags */}</div>
   </article>
   ```
4. **Line-by-line explanation:**
   - `group` marks `<article>` as the parent hover container. Any child with `group-hover:*` responds whenever the pointer enters anywhere inside `<article>`.
   - `overflow-hidden` clips the oversized corner orb (`-right-3 -top-3 w-20 h-20`) cleanly to the card's `rounded-3xl` curve.
   - `h-full` on `<RevealBox>` and `<article>` plus `flex-col justify-between` stretches cards in the same row to equal height and pushes every card's tech-stack tag strip to the bottom edge.
5. **Key takeaways:** Pair `group` on cards with `h-full flex flex-col justify-between` so multi-column card grids feel cohesive and aligned regardless of paragraph length.

---

### 2.7 Responsive Flex Direction & Pill Alignment (`ResumeSection.js`)
1. **Concept:** Switching a card from stacked (`flex-col`) on mobile to horizontal (`sm:flex-row`) on larger screens while keeping status/date pills crisp with `shrink-0`, `whitespace-nowrap`, and `self-start`.
2. **Purpose:** Keeps long role descriptions readable beside a date pill (`1.8 Years Total · 2023 – Present`) on desktop without squishing or wrapping the pill text awkwardly on phones.
3. **Implementation:** `frontend/src/components/sections/ResumeSection.js`.
   ```javascript
   <article className="bg-white p-6 sm:p-7 rounded-2xl border-2 border-bubblegum-pink pop-shadow flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
     <div className="flex flex-col gap-2">...</div>
     <span className="font-label-sm text-xs ... shrink-0 self-start sm:self-auto ... whitespace-nowrap">
       {role.period}
     </span>
   </article>
   ```
4. **Line-by-line explanation:**
   - `flex-col sm:flex-row` stacks the description above the date pill on narrow screens and places them side by side at `>= 640px`.
   - `sm:items-baseline` aligns the date pill cleanly with the role title baseline on wider screens.
   - `shrink-0` stops flexbox from shrinking the pill width when the left column has a long paragraph; `whitespace-nowrap` keeps the date on one line.
   - `self-start sm:self-auto` keeps the pill sized to its content when stacked vertically (`flex-col`), instead of stretching full-width across the card.
5. **Key takeaways:** Whenever placing a badge or button next to long text inside a flex row, pair `shrink-0` and `whitespace-nowrap` with `self-start` for clean mobile stacking.

---

### 2.8 Layered Ping Status Dot & Safe Text Wrapping (`ContactSection.js`)
1. **Concept:** Layering an `animate-ping` ring over a static status dot (`relative` + `absolute`), and wrapping long email links cleanly on narrow screens (`max-w-full break-all sm:break-normal`).
2. **Purpose:** Keeps the live availability dot visible at all times while pulsing, and prevents long email pill buttons from overflowing 360px phone screens.
3. **Implementation:** `frontend/src/components/sections/ContactSection.js`.
   ```javascript
   <span className="relative flex h-2.5 w-2.5 shrink-0">
     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
     <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
   </span>
   ```
4. **Line-by-line explanation:**
   - The outer `relative flex h-2.5 w-2.5` reserves a `10px × 10px` box; the `absolute` inner span expands and fades (`animate-ping`), while the second `relative` span stays solid in the center.
   - On the email pill, `max-w-full break-all sm:break-normal` lets long email text wrap if a mobile screen is narrower than the pill, while keeping it single-line at `>= 640px`.
5. **Key takeaways:** Pair an `absolute animate-ping` layer with a solid `relative` core dot for smooth live status indicators.

---

### 2.9 Spring Physics & Global Pause-Motion CSS Overrides (`globals.css`)
1. **Concept:** Combining CSS custom easing (`cubic-bezier`), keyframe animations (`@keyframes stickerPop`), and an HTML attribute selector (`html[data-motion-paused="true"]`).
2. **Purpose:** Gives cards and tech pills a lively neo-sticker bounce on hover/click while letting one `data-motion-paused="true"` attribute freeze all ambient motion instantly.
3. **Implementation:** `frontend/src/styles/tokens.css` and `frontend/src/app/globals.css`.
   ```css
   .spring-card {
     transition: transform 280ms var(--ease-spring), box-shadow 280ms var(--ease-spring);
   }
   .spring-card:hover {
     transform: translateY(-4px);
   }
   html[data-motion-paused="true"] .animate-bubble-float {
     animation: none !important;
   }
   ```
4. **Line-by-line explanation:**
   - `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` overshoots slightly past the target (`1.56`) before settling, creating a playful tactile bounce.
   - `html[data-motion-paused="true"]` targets the `<html>` element set by `MotionContext.js`, disabling animations across the entire page with zero extra JavaScript loops.
5. **Key takeaways:** Driving global animation toggles through a `data-*` attribute on `<html>` keeps CSS rules clean and centralized.

---

## 3. Custom Hooks Documentation

### 3.1 `useRevealOnScroll`
- **Custom hook name:** `useRevealOnScroll`
- **File location:** `frontend/src/hooks/useRevealOnScroll.js`
- **Purpose of the hook:** Watches a DOM element and returns `true` once it enters the browser viewport so components can smoothly fade/slide into view.
- **Why a custom hook was needed:** Every section and card in the Stitch design uses scroll reveal (`reveal-item`). Putting `IntersectionObserver` setup inside a reusable hook avoids copying the same `useRef` + `useEffect` boilerplate into every section component.
- **What problem it solves:** Keeps scroll-animation logic separate from UI markup, safely cleans up the browser observer on unmount, and respects users who have `prefers-reduced-motion` enabled.
- **Parameters and return values:**
  - **Parameters:** Optional `options` object `{ threshold = 0.1, rootMargin = "0px 0px -40px 0px" }`.
  - **Returns:** `{ elementRef, isVisible }` — attach `elementRef` to the container element, and toggle CSS classes based on `isVisible`.
- **Implementation & Line-by-line explanation:**
  ```javascript
  // frontend/src/hooks/useRevealOnScroll.js
  "use client";

  import { useEffect, useRef, useState } from "react";

  function useRevealOnScroll(options = {}) {
    const { threshold = 0.1, rootMargin = "0px 0px -40px 0px" } = options;
    const elementRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const node = elementRef.current;
      if (!node) {
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        const frameId = requestAnimationFrame(() => {
          setIsVisible(true);
        });
        return () => cancelAnimationFrame(frameId);
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsVisible(true);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold, rootMargin }
      );

      observer.observe(node);

      return () => {
        observer.disconnect();
      };
    }, [threshold, rootMargin]);

    return { elementRef, isVisible };
  }

  export default useRevealOnScroll;
  ```
  1. `useRef(null)` creates a persistent reference box (`elementRef`) that will point to the actual HTML `<div>` once React renders it.
  2. `useState(false)` tracks whether the element has appeared on screen yet (`isVisible`).
  3. `useEffect(..., [threshold, rootMargin])` runs in the browser *after* the element mounts to the DOM.
  4. `prefersReducedMotion` checks the user's OS accessibility setting — if they prefer reduced motion, we immediately set `isVisible(true)` with no waiting.
  5. `new IntersectionObserver(...)` asks the browser to notify us when at least `10%` (`threshold: 0.1`) of the element enters the screen, then calls `observer.unobserve(entry.target)` so it only animates once.
  6. `return () => observer.disconnect()` is the cleanup function that prevents memory leaks if the component unmounts.
  7. Returning `{ elementRef, isVisible }` lets any component destructure only what it needs.
- **Where and how it is used in the project:** Used inside `frontend/src/components/ui/RevealBox.js`, which wraps blocks inside `HeroSection.js`.
- **Practical usage example:**
  ```javascript
  "use client";
  import useRevealOnScroll from "@/hooks/useRevealOnScroll";

  function FadeInCard({ children }) {
    const { elementRef, isVisible } = useRevealOnScroll();
    return (
      <div
        ref={elementRef}
        className={`transition-opacity duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}
      >
        {children}
      </div>
    );
  }
  ```

---

### 3.2 `useMouseParallax`
- **Custom hook name:** `useMouseParallax`
- **File location:** `frontend/src/hooks/useMouseParallax.js`
- **Purpose of the hook:** Converts cursor movement across the screen into small `(x, y)` pixel offsets scaled by a `depth` multiplier.
- **Why a custom hook was needed:** Multiple layers (background bubble orbs and Hero portrait stickers) need independent pointer-driven drift without repeating `pointermove` listeners and `requestAnimationFrame` throttling.
- **What problem it solves:** Smoothly throttles high-frequency mouse events with `requestAnimationFrame`, ignores touch-only devices (`(pointer: fine)`), and resets cleanly to `(0, 0)` when `isMotionPaused` is active.
- **Parameters and return values:**
  - **Parameters:** `depth` (number, defaults to `16` — positive values move with the cursor; negative values move opposite for foreground/background depth).
  - **Returns:** `{ x, y }` pixel offset object.
- **Implementation & Line-by-line explanation:**
  ```javascript
  // frontend/src/hooks/useMouseParallax.js
  "use client";

  import { useEffect, useState } from "react";
  import { useMotion } from "@/context/MotionContext";

  function useMouseParallax(depth = 16) {
    const { isMotionPaused } = useMotion();
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    useEffect(() => {
      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

      if (isMotionPaused || !hasFinePointer) {
        const resetId = requestAnimationFrame(() => {
          setOffset({ x: 0, y: 0 });
        });
        return () => cancelAnimationFrame(resetId);
      }

      let frameId = null;

      const handlePointerMove = (event) => {
        const normalizedX = event.clientX / window.innerWidth - 0.5;
        const normalizedY = event.clientY / window.innerHeight - 0.5;

        if (frameId) {
          cancelAnimationFrame(frameId);
        }

        frameId = requestAnimationFrame(() => {
          setOffset({
            x: Math.round(normalizedX * depth * 10) / 10,
            y: Math.round(normalizedY * depth * 10) / 10,
          });
        });
      };

      window.addEventListener("pointermove", handlePointerMove, { passive: true });

      return () => {
        if (frameId) {
          cancelAnimationFrame(frameId);
        }
        window.removeEventListener("pointermove", handlePointerMove);
      };
    }, [depth, isMotionPaused]);

    return offset;
  }

  export default useMouseParallax;
  ```
  1. `event.clientX / window.innerWidth - 0.5` maps the cursor from `0..width` into `-0.5..+0.5` so the center of the screen is `(0, 0)`.
  2. `requestAnimationFrame` ensures we only update React state at most once per display frame (~60fps).
  3. `{ passive: true }` tells the browser this listener never blocks scrolling.
  4. The cleanup function removes the event listener and cancels any pending animation frame.
- **Where and how it is used in the project:** Used by `ParallaxLayer.js` in `app/layout.js` (ambient bubble orbs) and `HeroSection.js` (floating stickers).

---

### 3.3 `useScrollProgress`
- **Custom hook name:** `useScrollProgress`
- **File location:** `frontend/src/hooks/useScrollProgress.js`
- **Purpose of the hook:** Calculates overall page scroll percentage (`0` to `100`) and detects which portfolio section is currently active in the viewport.
- **Why a custom hook was needed:** Keeps `Header.js` focused on rendering links and the progress bar while isolating `window.scrollY` math and `getBoundingClientRect()` checks in one reusable hook.
- **What problem it solves:** Dynamically updates the top reading progress bar and highlights the current navbar item as the user scrolls.
- **Parameters and return values:**
  - **Parameters:** `sectionIds` (array of element IDs, e.g. `["vision", "selected-works", "resume", "contact"]`).
  - **Returns:** `{ progress, activeSectionId }`.
- **Implementation & Line-by-line explanation:**
  - Computes `scrollableHeight = documentElement.scrollHeight - window.innerHeight` and divides `window.scrollY` by it to get `0–100%`.
  - Loops through `ids`, finds whichever section has `rect.top <= 160` with the largest `rect.top` (`closestTop` — so it works regardless of array order), and highlights the final section when scrolled to the bottom of the page.
  - Cleans up both `scroll` and `resize` listeners on unmount.
- **Where and how it is used in the project:** Used in `frontend/src/components/layout/Header.js` to drive the 3px bubblegum-pink scroll bar and active nav pill dot.

---

## 4. Backend Concepts (NestJS)

*No backend modules have been implemented yet. Per our step-by-step plan, NestJS (`backend/`) and its concepts (Modules, Controllers, Services, Validation, CORS, API integration) will be introduced and documented here when we build the interactive Contact Form feature.*

---

## 5. General Architecture Concepts

### 5.1 Separating Data from UI (`src/data/portfolioData.js`)
1. **Concept:** Keeping static content and navigation arrays in a dedicated data module.
2. **Purpose:** Separates *what* the portfolio says from *how* it is rendered.
3. **Project connection:** `NAV_LINKS`, `HERO_DATA`, and `FOOTER_LINKS` live in `frontend/src/data/portfolioData.js` and are imported by `Header.js`, `HeroSection.js`, and `Footer.js`.
4. **Key takeaways:** Updating a nav label or portrait path later requires editing one data object rather than hunting through JSX.
