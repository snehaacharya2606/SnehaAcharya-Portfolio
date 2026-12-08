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
7. **Project connection:** `app/layout.js` wraps `app/page.js`, which renders `<PortfolioSections />` (which displays `HeroSection`, `PhilosophySection`, `SelectedWorksSection`, `ResumeSection`, and `ContactSection`).
8. **Alternatives:** Rendering `<Header />` and `<Footer />` manually inside each page file (harder to maintain).
9. **Key takeaways:** Put UI that belongs on *every* page in `layout.js`; put page-specific content in `page.js`.

---

### 1.2 Server Components vs. Client Components (`"use client"`)
1. **Concept:** React Server Components (default in Next.js) vs. Client Components.
2. **Purpose:** Keep pages fast by running static UI on the server while opting into browser JavaScript only when interactivity or browser APIs are needed.
3. **Problem:** Browser features like `useState`, `onClick`, and `IntersectionObserver` do not exist on the server. Calling them in a Server Component throws an error.
4. **Implementation:**
   - Server / pure presentational Components (no `"use client"`): `page.js`, `HeroSection.js`, `PhilosophySection.js`, `SelectedWorksSection.js`, `ResumeSection.js`, `ContactSection.js`, `StickerBadge.js`, `BubbleButton.js`, `Icon.js`.
   - Client Components (`"use client"` at line 1): `PortfolioSections.js` (calls `usePortfolioData` to fetch live API sections), `Header.js` & `Footer.js` (call `useNavigationData` + `useState`/`useScrollProgress`), `MotionContext.js`, `MotionToggle.js`, `ParallaxLayer.js`, `InteractiveSticker.js`, `RevealBox.js`, and all custom hooks (`useRevealOnScroll.js`, `usePortfolioData.js`, `useNavigationData.js`).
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
2. **Purpose:** Renders navigation links cleanly from `links` and `footerLinks` instead of hardcoding duplicate `<Link>` tags.
3. **Problem:** Repeating several nearly identical `<Link>` blocks makes adding or renaming a menu item tedious.
4. **Implementation:** `frontend/src/hooks/useNavigationData.js`, `Header.js`, and `Footer.js`.
   ```javascript
   {links.map((link) => (
     <Link key={link.href} href={link.href} className="...">
       <span>{link.label}</span>
     </Link>
   ))}
   ```
5. **Line-by-line explanation:**
   - `.map()` loops over every item in `links` (returned from `GET /api/portfolio/navigation`) and returns a `<Link>` element for each one.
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
4. **Implementation:** `frontend/src/app/layout.js`, `backend/src/modules/portfolio/data/portfolio.data.js`, and `frontend/src/components/sections/HeroSection.js`.
   ```javascript
   const portraitSrc =
     portrait.imageUrl || portrait.src || "/images/sneha-portrait.jpg";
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
     src={portraitSrc}
     alt={portrait.alt}
     fill
     priority
     sizes="(max-width: 1024px) 100vw, 40vw"
     className="object-cover"
   />
   ```
5. **Line-by-line explanation:**
   - The backend `GET /api/profile/hero` response sends `portrait.imageUrl: "/images/sneha-portrait.jpg"`, which resolves from `frontend/public/images/sneha-portrait.jpg`. `HeroSection.js` accepts either `portrait.imageUrl` (from JSON API responses) or `portrait.src` (for any static image object).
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
   - `id="vision"` creates a scroll target so clicking `Philosophy` in the navbar jumps directly to this section.
   - `<h2>` follows the single `<h1>` in `HeroSection.js`, and each pillar card uses `<h3>` under that `<h2>`.
   - `<blockquote>` semantically marks the featured philosophy statement as a quotation.
6. **Project connection:** Connects `navigation.links` (`href: "#vision"`) from `GET /api/portfolio/navigation` in `Header.js` directly to `PhilosophySection.js`.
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
   - `SelectedWorksSection` loops through `projects` (passed via `data` from `GET /api/projects`) and renders `<ProjectCard project={project} />` for each entry.
   - `renderHighlightedText` splits the plain description string around `highlight` (like `"$25/month"`) and returns a React Fragment (`<>...</>`) with a styled `<strong>` element in the middle.
   - Inside `ProjectCard`, `tags.map(...)` renders a nested list of tech-stack pills for each card.
6. **Project connection:** `GET /api/projects` feeds `PortfolioSections.js` → `SelectedWorksSection.js`, which passes each project object to `ProjectCard.js`.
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
   import PortfolioSections from "@/components/sections/PortfolioSections";

   export default function HomePage() {
     return <PortfolioSections />;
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

### 1.12 API Service Layer & Frontend–Backend Sync (`portfolioService.js` & `PortfolioSections.js`)
1. **Concept:** Separating HTTP `fetch()` logic into `src/services/` with one focused function per backend resource, then fetching sections in parallel via custom hooks and passing fetched data down as props.
2. **Purpose:** Keeps UI components (`Header`, `Footer`, `HeroSection`, `SelectedWorksSection`, etc.) clean and decoupled from URLs, envelopes, and loading/error logic—each component renders whatever `data` arrives from its corresponding NestJS endpoint.
3. **Problem:** Fetching a monolithic endpoint or putting `fetch("http://localhost:3001/api/...")` directly inside every component duplicates envelope unwrapping and couples UI markup to HTTP details.
4. **Implementation:** `frontend/src/services/portfolioService.js`, `frontend/src/components/sections/PortfolioSections.js`, `frontend/src/components/layout/Header.js`, and `frontend/src/components/layout/Footer.js`.
   ```javascript
   // frontend/src/services/portfolioService.js
   const API_BASE_URL =
     process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

   async function requestJson(endpoint) {
     const response = await fetch(`${API_BASE_URL}${endpoint}`, {
       cache: "no-store",
     });
     const payload = await response.json();

     if (!response.ok || !payload.success) {
       throw new Error(payload.message || "Failed to fetch portfolio data");
     }

     return payload.data; // Unwraps ResponseInterceptor's { success, data, timestamp }
   }

   export const fetchNavigation = () => requestJson("/portfolio/navigation");
   export const fetchHero = () => requestJson("/profile/hero");
   export const fetchPhilosophy = () => requestJson("/profile/philosophy");
   export const fetchProjects = (tag) =>
     requestJson(`/projects${tag ? `?tag=${encodeURIComponent(tag)}` : ""}`);
   export const fetchExperience = () => requestJson("/experience");
   export const fetchContact = () => requestJson("/profile/contact");
   ```
5. **Line-by-line explanation:**
   - `NEXT_PUBLIC_API_URL` lets browser client code read the backend base URL from `.env` (in Next.js, browser-accessible env variables must start with `NEXT_PUBLIC_`).
   - `requestJson` checks `response.ok` and `payload.success`, then unwraps `payload.data` so callers receive the clean section object directly.
   - `PortfolioSections.js` uses `usePortfolioData()` to render an animated skeleton while loading, a retry error card if the backend is unreachable, or the five section components (`HeroSection`, `PhilosophySection`, `SelectedWorksSection`, `ResumeSection`, `ContactSection`) with live API `data` props.
   - `Header.js` and `Footer.js` call `useNavigationData()` (`GET /api/portfolio/navigation`) for `brandName`, `cta`, `links`, and `footerLinks`.
6. **Project connection:** Connects Next.js (`localhost:3000`) to 6 individual NestJS endpoints (`/api/portfolio/navigation`, `/api/profile/hero`, `/api/profile/philosophy`, `/api/projects`, `/api/experience`, `/api/profile/contact`).
7. **Key takeaways:** Centralize `fetch` calls in `src/services/`, unwrap API envelopes in one place, load independent endpoints in parallel with `Promise.all`, and show clear loading/retry states instead of silent fallbacks.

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

### 3.4 `usePortfolioData`
- **Custom hook name:** `usePortfolioData`
- **File location:** `frontend/src/hooks/usePortfolioData.js`
- **Purpose of the hook:** Fetches all five main page sections in parallel (`fetchHero`, `fetchPhilosophy`, `fetchProjects`, `fetchExperience`, `fetchContact`) from the NestJS backend and manages `isLoading`, `error`, and manual `reload`.
- **Why a custom hook was needed:** Keeps `Promise.all(...)` orchestration, `isLoading`/`error` state, async unmount cleanup (`isMounted`), and retry logic (`reload`) out of `PortfolioSections.js`.
- **What problem it solves:** Fetches every portfolio section independently from live backend routes without relying on `portfolioData.js`, avoids Next.js 16 `cacheComponents` uncached-SSR errors by fetching client-side, and avoids React 19 `set-state-in-effect` warnings by only updating state inside async callbacks and `reload`.
- **Parameters and return values:**
  - **Parameters:** None.
  - **Returns:** `{ portfolio, isLoading, error, reload }`.
- **Implementation & Line-by-line explanation:**
  ```javascript
  // frontend/src/hooks/usePortfolioData.js (simplified)
  function usePortfolioData() {
    const [portfolio, setPortfolio] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

    const reload = useCallback(() => {
      setIsLoading(true);
      setError("");
      setReloadCount((count) => count + 1);
    }, []);

    useEffect(() => {
      let isMounted = true;

      Promise.all([
        fetchHero(),
        fetchPhilosophy(),
        fetchProjects(),
        fetchExperience(),
        fetchContact(),
      ])
        .then(([hero, philosophy, selectedWorks, experience, contact]) => {
          if (!isMounted) return;
          setPortfolio({ hero, philosophy, selectedWorks, experience, contact });
          setError("");
        })
        .catch((err) => {
          if (!isMounted) return;
          setError(err?.message || "Could not load portfolio data from the NestJS backend.");
        })
        .finally(() => {
          if (isMounted) setIsLoading(false);
        });

      return () => {
        isMounted = false;
      };
    }, [reloadCount]);

    return { portfolio, isLoading, error, reload };
  }
  ```
  1. `useState(true)` starts in loading state on mount, so the skeleton renders cleanly without calling `setState` synchronously inside `useEffect`.
  2. `Promise.all([...])` fires all 5 HTTP `GET` requests simultaneously instead of waiting for one before starting the next.
  3. `reloadCount` lets the Retry button re-trigger the `useEffect` fetch sequence cleanly via `reload()`.
- **Where and how it is used in the project:** Used in `frontend/src/components/sections/PortfolioSections.js`.

---

### 3.5 `useNavigationData`
- **Custom hook name:** `useNavigationData`
- **File location:** `frontend/src/hooks/useNavigationData.js`
- **Purpose of the hook:** Fetches header and footer navigation links, brand name, and CTA config from `GET /api/portfolio/navigation`.
- **Why a custom hook was needed:** Both `Header.js` and `Footer.js` need navigation data from `/api/portfolio/navigation`; sharing a hook avoids duplicating `useEffect` fetch code in layout components.
- **What problem it solves:** Initializes a minimal `DEFAULT_NAVIGATION` shell (`brandName`, `cta`, `links: []`, `footerLinks: []`) so the top bar and footer stay valid while loading or if the backend is offline (allowing `PortfolioSections`'s retry banner to stay clearly visible).
- **Parameters and return values:**
  - **Parameters:** None.
  - **Returns:** `{ brandName, cta, links, footerLinks }`.
- **Implementation & Line-by-line explanation:**
  ```javascript
  // frontend/src/hooks/useNavigationData.js (simplified)
  function useNavigationData() {
    const [navigation, setNavigation] = useState(DEFAULT_NAVIGATION);

    useEffect(() => {
      let isMounted = true;
      fetchNavigation()
        .then((apiNav) => {
          if (isMounted && apiNav) setNavigation(apiNav);
        })
        .catch(() => {
          // Keep minimal header/footer shell if backend is offline
        });
      return () => {
        isMounted = false;
      };
    }, []);

    return navigation;
  }
  ```
- **Where and how it is used in the project:** Used in `frontend/src/components/layout/Header.js` and `frontend/src/components/layout/Footer.js`.

---

## 4. Backend Concepts (NestJS in JavaScript)

NestJS organizes backend code into **three clear layers**:
1. **Modules (`*.module.js`)** — Group related features together and connect dependencies.
2. **Controllers (`*.controller.js`)** — Receive incoming HTTP requests (`GET`, `POST`, etc.) and return responses.
3. **Services (`*.service.js`)** — Hold business logic and data access (kept completely separate from HTTP route code).

### 4.1 Startup Wiring & `GET` Request Lifecycle
1. **Startup:** `backend/src/main.js` calls `NestFactory.create(AppModule)`. `AppModule` loads `PortfolioModule`, `ProfileModule`, `ProjectsModule`, and `ExperienceModule`. Inside `ProjectsModule`, NestJS reads `imports: [PortfolioModule]`, creates `ProjectsService` with `PortfolioService` injected (`@Dependencies(PortfolioService)`), and creates `ProjectsController` with `ProjectsService` injected. `main.js` applies `/api`, CORS, `ResponseInterceptor`, `HttpExceptionFilter`, and Swagger (`/api/docs`).

```text
Browser / Next.js Frontend
   │  GET http://localhost:3001/api/projects?tag=React
   ▼
1. CORS & Prefix Check (main.js)
   │  Checks origin (http://localhost:3000), strips "/api"
   ▼
2. Route Matching (projects.controller.js)
   │  Matches @Controller("projects") -> @Get()
   │  @Bind(Query("tag")) extracts "React"
   ▼
3. Interceptor Entry (response.interceptor.js)
   │  Calls next.handle() to run the controller method
   ▼
4. Controller -> Service -> Data
   │  ProjectsController.getProjects("React")
   │    -> ProjectsService.getSelectedWorks("React")
   │      -> PortfolioService.getSection("selectedWorks")
   │        -> reads PORTFOLIO_DATA in portfolio.data.js
   ▼
5a. Success Path (ResponseInterceptor)        5b. Error Path (HttpExceptionFilter)
   Wraps return value into:                      If NotFoundException is thrown:
   { success: true, data, timestamp }            { success: false, statusCode: 404, ... }
   │                                             │
   └──────────────────► HTTP JSON Response ◄─────┘
```

### 4.2 Modules (`@Module`)
1. **Concept:** A NestJS **Module** (`@Module({ ... })`) groups controllers and providers for one feature domain.
2. **Purpose:** Keeps `portfolio`, `profile`, `projects`, and `experience` clean and self-contained.
3. **Implementation:** `backend/src/app.module.js` and `backend/src/modules/portfolio/portfolio.module.js`.
   ```javascript
   @Module({
     controllers: [PortfolioController],
     providers: [PortfolioService],
     exports: [PortfolioService],
   })
   export class PortfolioModule {}
   ```
4. **Key takeaways:** `exports` shares `PortfolioService` so other modules can import `PortfolioModule` and reuse the single source of truth.

### 4.3 Controllers, REST Routes, `@Bind`, `@Query`, and `@Param`
1. **Concept:** **Controllers** map URL paths and HTTP methods (`@Get`) to JavaScript methods, using `@Bind(...)` to bind route and query parameters in pure JavaScript.
2. **Problem:** TypeScript NestJS uses parameter decorators like `getProjects(@Query("tag") tag)`, but pure JavaScript + Babel does **not** support parameter decorators (`SyntaxError: Invalid or unexpected token`).
3. **Implementation:** `backend/src/modules/projects/projects.controller.js`.
   ```javascript
   @Controller("projects")
   @Dependencies(ProjectsService)
   export class ProjectsController {
     constructor(projectsService) {
       this.projectsService = projectsService;
     }

     @Get()
     @Bind(Query("tag"))
     getProjects(tag) {
       return this.projectsService.getSelectedWorks(tag);
     }

     @Get("tools")
     getOtherTools() {
       return this.projectsService.getOtherTools();
     }

     @Get(":id")
     @Bind(Param("id"))
     getProjectById(id) {
       return this.projectsService.getProjectById(id);
     }
   }
   ```
4. **Key takeaways:** Always place static routes (`@Get("tools")`) before dynamic routes (`@Get(":id")`), and in JavaScript NestJS always place `@Bind(Query(...))` / `@Bind(Param(...))` above the method.

### 4.4 Services (`@Injectable`) & Dependency Injection (`@Dependencies`)
1. **Concept:** **Services** hold business logic/data access, and **Dependency Injection (DI)** passes them into constructors automatically.
2. **Implementation:** `backend/src/modules/projects/projects.service.js`:
   ```javascript
   @Injectable()
   @Dependencies(PortfolioService)
   export class ProjectsService {
     constructor(portfolioService) {
       this.portfolioService = portfolioService;
     }
     ...
   }
   ```
3. **Key takeaways:** Because JavaScript lacks TypeScript runtime parameter types, `@Dependencies(...)` tells NestJS which providers to inject into `constructor(...)`.

### 4.5 Response Interceptor & Global Exception Filter
1. **`ResponseInterceptor` (`backend/src/common/interceptors/response.interceptor.js`):** Uses RxJS `pipe(map(...))` to wrap every successful response in `{ success: true, data, timestamp }`.
2. **`HttpExceptionFilter` (`backend/src/common/filters/http-exception.filter.js`):** Uses `@Catch()` to catch errors (like `NotFoundException` from `ProjectsService.getProjectById`) and return `{ success: false, statusCode, message, path, timestamp }`.
3. **Project connection:** Registered globally in `backend/src/main.js`.

### 4.6 Babel in `backend/` & Global Prefix / CORS
1. **Babel (`backend/babel.config.json`):** Compiles ES modules and NestJS decorators (`@babel/preset-env` with `"targets": { "node": "current" }`, `@babel/plugin-proposal-decorators` `{ "legacy": true }`, `@babel/plugin-transform-class-properties` `{ "loose": true }`) for Node.js. *(The Next.js `frontend/` uses its own built-in SWC compiler and does not need Babel.)*
2. **CORS & Global Prefix (`backend/src/main.js` & `backend/src/config/app.config.js`):** `app.setGlobalPrefix("api")` prefixes all routes with `/api`, and `app.enableCors({ origin: appConfig.frontendOrigin })` allows configured origins (such as `http://localhost:3000` or `https://sneha-acharya-portfolio.vercel.app`). `app.config.js` trims trailing `/` characters and supports comma-separated origins in `FRONTEND_ORIGIN` so trailing-slash mismatches never block browser `fetch()` calls.

### 4.7 Swagger UI (`@nestjs/swagger`) & `backend/openapi.json`
1. **Live Swagger UI (`backend/src/config/swagger.config.js`):** `DocumentBuilder` + `SwaggerModule.setup("docs", app, document, { useGlobalPrefix: true })` serves interactive docs at `/api/docs` and live OpenAPI JSON at `/api/docs-json`. Controllers use Babel-safe `@ApiTags`, `@ApiOperation`, `@ApiQuery`, `@ApiParam`, and `@ApiResponse` decorators.
2. **Static `backend/openapi.json`:** A portable OpenAPI 3.0.3 spec checked into Git for importing into Postman/Insomnia/Bruno, viewing offline without running the server, sharing an API contract, and running automated QA contract checks.

---

## 5. General Architecture Concepts

### 5.1 Separating Data from UI (From Static Module to Backend Single Source of Truth)
1. **Concept:** Keeping content and navigation arrays completely separate from React JSX—first in a local data file, then served exclusively from the NestJS backend.
2. **Purpose:** Separates *what* the portfolio says from *how* it is rendered, so updating copy, roles, or projects happens in one place without editing component files.
3. **Project connection:**
   - Originally, copy lived in `frontend/src/data/portfolioData.js` (now kept only as a legacy reference snapshot and unused at runtime).
   - Now `backend/src/modules/portfolio/data/portfolio.data.js` acts as the single source of truth, served via individual NestJS REST routes (`GET /api/portfolio/navigation`, `/api/profile/hero`, `/api/profile/philosophy`, `/api/projects`, `/api/experience`, `/api/profile/contact`) and consumed by `Header.js`, `Footer.js`, and `PortfolioSections.js`.
4. **Key takeaways:** Keeping components purely presentational (`({ data }) => ...`) made switching from a local JS file to live NestJS API calls effortless with zero layout rewrites.

---

### 5.2 Multi-Stage Dockerfiles & Docker Compose (`Dockerfile` & `docker-compose.yml`)
1. **Concept:** Packaging `frontend/` and `backend/` into isolated production containers using **multi-stage builds**, then orchestrating them together with **Docker Compose**.
2. **Purpose:** Lets anyone build and start both services in one command (`docker compose up --build`) using identical Node.js (`node:22-alpine`) production environments regardless of host OS.
3. **Problem:** Shipping raw `node_modules/` (including Babel CLI, ESLint, and dev tools) creates huge images, while starting `frontend` before `backend` is ready causes initial API calls to fail.
4. **Implementation:** `frontend/Dockerfile`, `frontend/.dockerignore`, `backend/Dockerfile`, `backend/.dockerignore`, and `docker-compose.yml`.
   - **Multi-stage builds (`AS builder` → `AS runner`):**
     - In `backend/Dockerfile`, Stage 1 installs all dependencies (including `@babel/*`) and runs `npm run build` (`babel src -d dist`); Stage 2 installs only production dependencies (`npm ci --omit=dev`) and copies only `/app/dist`.
     - In `frontend/Dockerfile`, Stage 1 runs `npm run build` (`next build --webpack`); Stage 2 copies `.next`, `public`, `next.config.mjs`, and production `node_modules`.
   - **`.dockerignore` files:** Exclude `node_modules`, `.next`, `dist`, and `.env` so local Windows/host files aren't copied into Linux Alpine containers.
   - **Non-root `USER node` + `--chown=node:node`:** Containers run as the unprivileged `node` user instead of `root`, and `--chown=node:node` on `.next` ensures Next.js `<Image>` optimization can write its cache without permission errors.
   - **Build-time `ARG NEXT_PUBLIC_API_URL`:** Because `usePortfolioData` and `useNavigationData` run in the user's browser, Next.js needs `NEXT_PUBLIC_API_URL=http://localhost:3001/api` (the exposed host URL, *not* internal Docker hostname `backend:3001`) baked in during `next build`.
   - **`healthcheck` + `depends_on` (`condition: service_healthy`):** `docker-compose.yml` polls `http://127.0.0.1:3001/api/health` inside the `backend` container using Node's built-in `fetch` before starting `frontend`.
5. **Key takeaways:** Use `.dockerignore`, separate `builder` and `runner` stages with `--omit=dev`, run containers as non-root `USER node`, and remember that browser-side `NEXT_PUBLIC_*` env vars must resolve from the user's browser, not internal container DNS.

---

### 5.3 Separate Jenkins CI/CD Pipelines (`frontend/Jenkinsfile` & `backend/Jenkinsfile`)
1. **Concept:** Automating build verification, health smoke tests, Docker image checks, and cloud deployments using **Jenkins Declarative Pipelines** (`Jenkinsfile`).
2. **Purpose:** Gives `frontend/` and `backend/` independent CI/CD jobs so changing a CSS button doesn't force rebuilding the backend (and vice versa).
3. **Implementation:** `frontend/Jenkinsfile`, `backend/Jenkinsfile`, and `backend/scripts/smoke-test.js`.
   - **Cross-platform `runCmd` helper (`isUnix()`):** Checks `isUnix()` so the same pipeline runs `sh` on Linux/Docker Jenkins agents and `bat` on native Windows Jenkins without maintaining two files.
   - **First-run safe `when` guards:** Because Jenkins parameters (`params.*`) are `null` on a brand-new job's very first run, `RUN_DOCKER_BUILD != false` enables Docker verification by default while `DEPLOY_TO_CLOUD == true` safely skips cloud deployment until you opt in.
   - **Backend Smoke Test (`backend/scripts/smoke-test.js`):** Spawns `node dist/main.js` on a dedicated test port (`3101`), polls `GET /api/health` with `fetch()`, verifies `{ success: true, data: { status: "ok" } }`, and kills the child process in `finally`.
   - **Deploy Hooks + `withCredentials`:** Uses Jenkins **Secret text** credentials (`VERCEL_DEPLOY_HOOK_URL`, `RENDER_DEPLOY_HOOK_URL`) passed via `process.env` into Node `fetch(..., { method: "POST" })` so secret URLs are masked in build logs and avoid shell-quoting bugs across Windows/Linux.
4. **Key takeaways:** Always run automated lint, build, and `/api/health` smoke checks *before* triggering a deployment hook, and keep secret URLs inside Jenkins Credentials rather than hardcoding them in `Jenkinsfile`.

---

### 5.4 Large-Scale Industry CI/CD Pipeline Stages (Why Every Stage Exists + Examples)

In small projects, a pipeline mainly checks `lint` + `build` and triggers a deploy hook. In large-scale engineering teams (fintech, SaaS, e-commerce), thousands of users depend on uptime, so pipelines act as an automated **quality, security, and release gate** before code ever reaches production.

#### End-to-End Industry Flow
```text
1. Checkout & Secret Scan ─▶ 2. Deterministic Install ─▶ 3. Lint & Typecheck ─▶ 4. Unit & Integration Tests
   ─▶ 5. Security Scans (SAST / SCA / Image) ─▶ 6. Build & Smoke Test ─▶ 7. Push Immutable Artifact (ECR / GHCR)
   ─▶ 8. Deploy to Staging ─▶ 9. E2E (Playwright) & Load Tests ─▶ 10. Canary / Blue-Green Production Deploy
   ─▶ 11. Synthetic Health Monitoring, Alerts & Auto-Rollback
```

#### Stage-by-Stage Breakdown (With Examples & How It Maps to This Repo)

| Stage | Why Industry Runs It | Example Commands / Tools | Status in Our Project |
| :--- | :--- | :--- | :--- |
| **1. Checkout & Secret Scan** | Pulls exact Git commit and blocks commits containing leaked `.env` keys, DB passwords, or tokens before build starts. | `checkout scm`, `gitleaks detect --source .` | `Checkout SCM` active in both `Jenkinsfile`s |
| **2. Deterministic Install** | Uses lockfile-strict installs so Jenkins builds the *exact* same dependency tree tested locally—never silently upgrading packages. | `npm ci` (uses `package-lock.json`) | Active in `frontend/Jenkinsfile` & `backend/Jenkinsfile` |
| **3. Static Analysis (Lint & Typecheck)** | Fast-fail (~20–40s) check that catches syntax errors, React hook bugs, and style violations before expensive test suites run. | `npm run lint`, `prettier --check .`, `tsc --noEmit` | `npm run lint` (`ESLint`) active in `frontend/Jenkinsfile` |
| **4. Unit & Integration Tests** | Verifies business logic (services, controllers, UI state) and tests DB queries against a temporary test database container. Usually enforces minimum code coverage (e.g. 80%). | `jest --coverage`, `supertest` against ephemeral PostgreSQL | Upcoming (next natural upgrade alongside PostgreSQL) |
| **5. Security Scanning (SAST / SCA / Container)** | Finds known vulnerable npm packages (**SCA**), risky code patterns like SQL injection/XSS (**SAST**), and OS vulnerabilities inside Docker images. | `npm audit --audit-level=high`, SonarQube, Snyk, `trivy image app:sha` | Not yet added |
| **6. Build & Package Artifact** | Compiles frontend/backend once and packages an immutable Docker image tagged with the Git SHA (`app:9f3c21a`)—**Build Once, Deploy Everywhere**. | `npm run build`, `docker build -t api:${GIT_COMMIT} .` | `npm run build` + `docker build` active in both `Jenkinsfile`s |
| **7. Smoke Test (Boot Check)** | Boots the compiled app locally on an isolated port and pings `/api/health` to guarantee the build didn't break startup wiring or DI. | `node scripts/smoke-test.js` (`GET /api/health`) | Active in `backend/Jenkinsfile` (port `3101`) |
| **8. Push to Container Registry** | Uploads the tested, immutable Docker image to a central registry so staging and production pull the *exact* same bytes (also enables instant rollback by tag). | `docker push ghcr.io/org/api:${GIT_COMMIT}` | Not yet added (Vercel/Render build from GitHub today) |
| **9. Staging Deploy + E2E & Load Tests** | Deploys to a production-mirror **Staging** environment and runs real browser flows (**Playwright**) and traffic stress tests (**k6**) before real users see changes. | `npx playwright test`, `k6 run load-test.js` | Not yet added |
| **10. Production Rollout (Blue-Green / Canary)** | Avoids downtime and reduces blast radius: **Canary** sends 5% → 25% → 100% traffic to the new version; **Blue-Green** keeps the old version warm for 1-click rollback. | Kubernetes / Argo Rollouts / ECS + optional Jenkins `input` approval | Deploy Hook triggers Render / Vercel rollout |
| **11. Post-Deploy Verify & Notify** | Confirms live production `/api/health`, alerts Slack/Teams on pass/fail, and auto-rolls back if `5xx` error rates spike. | Slack webhook in `post { failure { ... } }`, Datadog/Prometheus alerts | Console summary in `post { success / failure }` |

#### Reference Example: Industry-Grade `Jenkinsfile` Pattern
*(Example below illustrates how large-scale teams combine parallel checks, security scans, registry push, staging Playwright tests, and manual production approval—beyond what our portfolio repo runs today.)*

```groovy
pipeline {
  agent any

  environment {
    IMAGE_TAG = "${env.GIT_COMMIT.take(7)}"
    REGISTRY  = "ghcr.io/example-org/portfolio-api"
  }

  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
      }
    }

    // Run fast static & security checks in parallel to cut pipeline time in half
    stage('Quality & Security Gates') {
      parallel {
        stage('Lint')        { steps { sh 'npm run lint' } }
        stage('Unit Tests')  { steps { sh 'npm test -- --coverage' } }
        stage('Audit Deps')  { steps { sh 'npm audit --audit-level=high' } }
      }
    }

    stage('Build & Scan Image') {
      steps {
        sh "docker build -t ${REGISTRY}:${IMAGE_TAG} ."
        sh "trivy image --severity HIGH,CRITICAL --exit-code 1 ${REGISTRY}:${IMAGE_TAG}"
      }
    }

    stage('Push Artifact') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'REGISTRY_CREDS', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
          sh 'echo "$PASS" | docker login ghcr.io -u "$USER" --password-stdin'
          sh "docker push ${REGISTRY}:${IMAGE_TAG}"
        }
      }
    }

    stage('Deploy Staging & Run Playwright E2E') {
      steps {
        sh "./scripts/deploy.sh staging ${IMAGE_TAG}"
        sh 'npx playwright test'
      }
    }

    stage('Production Approval & Canary Rollout') {
      input {
        message "Staging E2E passed for ${IMAGE_TAG}. Roll out to production?"
        ok "Deploy to Production"
      }
      steps {
        sh "./scripts/deploy.sh production ${IMAGE_TAG} --canary=10%"
        sh "./scripts/verify-error-rate.sh --promote-if-healthy"
      }
    }
  }

  post {
    failure {
      echo "Pipeline failed! Alerting team channel and keeping previous production version active."
    }
  }
}
```

#### Key Takeaways
- **Fail fast:** Put fast, cheap checks (`npm ci`, `ESLint`, unit tests) *first* so broken commits stop in 30 seconds instead of wasting 10 minutes on Docker/E2E runs.
- **Build once, deploy many:** Real production pipelines never rebuild source code separately on staging and production—they build **one** immutable Docker image (`api:9f3c21a`), test that exact image in staging, and promote it to production.
- **QA + DevOps bridge:** As a QA-grounded engineer, Stages **4 (Integration Tests)**, **7 (Smoke Tests)**, and **9 (Playwright E2E)** are where automated testing directly protects production releases.

---

### 5.5 Production Deployment, CORS Debugging & Local Jenkins Operations

This section captures the real-world production setup and troubleshooting lessons solved while deploying this portfolio to **Render + Vercel** and wiring up **local Jenkins**:

1. **Split Production Hosting (`Vercel` + `Render`) & Keeping `frontend/` + `backend/` Separate:**
   - **Why keep `frontend/` and `backend/` separate (monorepo):** Next.js (`frontend/`) uses SWC + Tailwind v4, while NestJS (`backend/`) uses Babel + `@babel/plugin-proposal-decorators` + Swagger. Keeping them as two directories inside one Git repo lets each deploy independently using **Root Directory** (`frontend` on Vercel, `backend` on Render).
   - **Why `backend/src/` was NOT renamed to `api/`:** On Vercel, every `.js` file inside an `api/` directory becomes its own serverless route. Renaming NestJS `src/` to `api/` would break NestJS modules/services. Keeping `src/` intact allows standard Node/Docker hosting on Render (and Docker Compose locally).
   - **Note on Docker vs. Vercel:** Vercel does not execute `docker-compose.yml` or custom Dockerfiles—it runs `npm run build` natively for Next.js. Render (or container hosts) can use `backend/Dockerfile` or `npm run build && npm start`.

2. **Next.js `NEXT_PUBLIC_*` Variables on Vercel (`Config` vs `Secret` + Build-Time Baking):**
   - **Build-time inlining:** Variables prefixed with `NEXT_PUBLIC_` (like `NEXT_PUBLIC_API_URL` in `frontend/src/services/portfolioService.js`) are embedded into the browser JavaScript bundle *during `next build`*. Changing them in Vercel requires **Redeploy** (with **Use existing Build Cache** unchecked) before the live site sees the new URL.
   - **Vercel `Config` vs `Secret`:** Vercel rejects saving `NEXT_PUBLIC_*` variables as `Secret` (since browser bundles are public to every visitor) and locks an already-saved `Secret` from switching types—requiring deleting and recreating it as `Config`.
   - **Accurate error telemetry (`PortfolioSections.js`):** Exporting `API_BASE_URL` from `portfolioService.js` and displaying `{API_BASE_URL}` inside `PortfolioSections.js` ensures the Retry error card shows the *actual* API URL baked into the build instead of a misleading hardcoded `localhost:3001` string.

3. **CORS Debugging in Browser DevTools & Trailing-Slash Normalization:**
   - **What happened in DevTools:** Even when Render returned HTTP `200 OK` on `GET /api/portfolio/navigation`, Chrome blocked the response with `CORS error` because `Access-Control-Allow-Origin` was `https://sneha-acharya-portfolio.vercel.app/` (with a trailing `/`), while browsers always send `Origin: https://sneha-acharya-portfolio.vercel.app` (without `/`).
   - **Code fix (`backend/src/config/app.config.js`):** Normalizes `FRONTEND_ORIGIN` by splitting on commas (supporting multiple origins like `http://localhost:3000,https://sneha-acharya-portfolio.vercel.app`) and stripping any trailing `/` with `.replace(/\/+$/, "")`.
   - **How to verify frontend → backend sync fast:** Open Chrome DevTools (`F12`) → **Network** → **Fetch/XHR** to confirm all 6 live endpoints (`navigation`, `hero`, `philosophy`, `projects`, `experience`, `contact`) return `200` from Render, inspect **Response Headers** (`Access-Control-Allow-Origin`), and test stopping the backend to confirm the **Retry API Connection** card appears with zero static fallback.

4. **Operating Local Jenkins on Windows:**
   - **GitHub Private Repo Authentication:** GitHub blocks account passwords over HTTPS (`status code 128`). Jenkins needs a **GitHub Personal Access Token (PAT)** saved as `Username with password`.
   - **Credential Types Matter (`Secret text` vs `Username with password`):** Our `Jenkinsfile` `withCredentials([string(...)])` requires **Kind = `Secret text`** (`RENDER_DEPLOY_HOOK_URL`, `VERCEL_DEPLOY_HOOK_URL`)—never `Username with password`.
   - **Deploy Hook URL vs Live API URL:** Cloud deploy hooks (`https://api.render.com/deploy/srv-...` and `https://api.vercel.com/v1/integrations/deploy/...`) are private webhook URLs from Service/Project Settings that trigger a rebuild from GitHub—distinct from your live `/api` endpoint URL.
   - **Windows Service User & `PATH` for Docker:** A Jenkins service running as `LocalSystem` often lacks Docker Desktop's CLI in System `Path` (`C:\Program Files\Docker\Docker\resources\bin`) and cannot reach Docker Desktop's user pipe (`dockerDesktopLinuxEngine`). Adding Docker to System `Path`, switching the Jenkins service **Log On** account in `services.msc` to your Windows user, and restarting Jenkins resolves both.
   - **Reading Logs & Stage View Matrix:** Installing the **`Pipeline: Stage View`** plugin renders the build/stage grid directly on the job **Status** page below Permalinks, while clicking **`#<build>` → Console Output** always provides complete logs even if a plugin popover appears blank.
