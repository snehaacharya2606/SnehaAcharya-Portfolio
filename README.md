# Sneha Acharya — Developer Portfolio

A responsive, learning-focused full-stack portfolio website built **screen by screen** from Google Stitch design references (`Soothing Bubblegum` theme), using **React + Next.js (JavaScript)** for the frontend and **NestJS (JavaScript)** for upcoming backend features.

---

## Project Structure

```text
SnehaAcharya-Portfolio/
├── frontend/                   # Next.js (App Router, JavaScript, Tailwind CSS)
│   ├── public/
│   │   └── images/             # Local image assets (sneha-portrait.jpg)
│   └── src/
│       ├── app/                # App Router pages, root layout, globals.css, icon.svg
│       ├── components/
│       │   ├── layout/         # Header.js, Footer.js
│       │   ├── sections/       # HeroSection.js, PhilosophySection.js, SelectedWorksSection.js, ResumeSection.js, ContactSection.js
│       │   ├── ui/             # Reusable UI primitives (BubbleButton, StickerBadge, ProjectCard, Icon, RevealBox, ParallaxLayer, InteractiveSticker, MotionToggle)
│       ├── context/            # React Context providers (MotionContext.js)
│       ├── data/               # Centralized portfolio copy & navigation data
│       ├── hooks/              # Custom React hooks (useRevealOnScroll.js, useMouseParallax.js, useScrollProgress.js)
│       └── styles/             # Centralized CSS variables (tokens.css)
├── backend/                    # NestJS (JavaScript) — will be added when Contact Form API is built
├── README.md
├── DESIGN.md
├── LEARNING.md
└── .gitignore
```

---

## Technologies Used

- **Frontend:** React 19, Next.js 16 (App Router, pure JavaScript), Tailwind CSS v4 + CSS Variables
- **Fonts:** `Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono` via `next/font/google`
- **Backend (Upcoming):** NestJS (JavaScript) for contact form handling & API endpoints

---

## Prerequisites

- **Node.js:** v20+ (verified with `v24.21.0`)
- **npm:** v10+ (verified with `11.19.0`)

---

## Installation & Setup

1. Clone or open the project root (`c:\Sneha-Portfolio`).
2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

---

## How to Run the Frontend

From the `frontend/` directory:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Frontend Scripts

Run inside `frontend/`:

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with hot reload |
| `npm run build` | Builds the optimized production bundle |
| `npm run start` | Runs the production server after `npm run build` |
| `npm run lint` | Runs ESLint (`eslint-config-next`) to catch code and React issues |

---

## Environment Variables

No environment variables are required yet for the frontend-only Hero & Layout milestone. When the NestJS backend and contact API are introduced, `.env.example` and environment setup instructions will be added here.

---

## Current Progress

- [x] Project foundation & centralized Design System (`tokens.css` + Tailwind `@theme`)
- [x] Responsive `Header`, `HeroSection`, and `Footer`
- [x] Section 01: Philosophy & Mindset (`#vision`)
- [x] Section 02: Selected Projects & Impact (`#selected-works`)
- [x] Section 03: Experience Timeline & Skills (`#resume`)
- [x] Section 04: Contact (`#contact`)
- [ ] Backend (NestJS): Interactive Contact Form API (optional next step)
