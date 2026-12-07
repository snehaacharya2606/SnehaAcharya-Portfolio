# Sneha Acharya — Developer Portfolio

A responsive, learning-focused full-stack portfolio website built **screen by screen** from Google Stitch design references (`Soothing Bubblegum` theme), using **React + Next.js (JavaScript)** for the frontend and **NestJS (JavaScript)** for upcoming backend features.

---

## Project Structure

```text
SnehaAcharya-Portfolio/
├── frontend/                   # Next.js (App Router, JavaScript, Tailwind CSS)
│   ├── Dockerfile              # Multi-stage Next.js production image
│   ├── .dockerignore
│   ├── .env.example            # Frontend API base URL (NEXT_PUBLIC_API_URL)
│   ├── public/
│   │   └── images/             # Local image assets (sneha-portrait.jpg)
│   └── src/
│       ├── app/                # App Router pages, root layout, globals.css, icon.svg
│       ├── components/
│       │   ├── layout/         # Header.js, Footer.js
│       │   ├── sections/       # PortfolioSections.js, HeroSection.js, PhilosophySection.js, SelectedWorksSection.js, ResumeSection.js, ContactSection.js
│       │   ├── ui/             # Reusable UI primitives (BubbleButton, StickerBadge, ProjectCard, Icon, RevealBox, ParallaxLayer, InteractiveSticker, MotionToggle)
│       ├── context/            # React Context providers (MotionContext.js)
│       ├── data/               # Legacy static copy reference (superseded by live NestJS API calls)
│       ├── hooks/              # Custom React hooks (useRevealOnScroll.js, useMouseParallax.js, useScrollProgress.js, usePortfolioData.js, useNavigationData.js)
│       ├── services/           # API client functions (portfolioService.js)
│       └── styles/             # Centralized CSS variables (tokens.css)
├── backend/                    # NestJS (App Router API, pure JavaScript + Babel + Swagger)
│   ├── Dockerfile              # Multi-stage NestJS/Babel production image
│   ├── .dockerignore
│   ├── package.json
│   ├── babel.config.json
│   ├── openapi.json            # Static OpenAPI 3.0 Swagger specification
│   ├── .env.example
│   └── src/
│       ├── main.js             # Bootstrap, /api prefix, CORS, filter/interceptor, Swagger
│       ├── app.module.js       # Root module + GET /api/health
│       ├── config/             # app.config.js, swagger.config.js
│       ├── common/             # filters/, interceptors/
│       └── modules/            # portfolio/, profile/, projects/, experience/
├── docker-compose.yml          # Orchestrates frontend + backend containers together
├── README.md
├── DESIGN.md
├── LEARNING.md
└── .gitignore
```

---

## Technologies Used

- **Frontend:** React 19, Next.js 16 (App Router, pure JavaScript), Tailwind CSS v4 + CSS Variables
- **Fonts:** `Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono` via `next/font/google`
- **Backend:** NestJS 11 (pure JavaScript compiled via Babel), `@nestjs/swagger` + `swagger-ui-express`, `nodemon`
- **Containers:** Docker multi-stage `Dockerfile`s + Docker Compose (`docker-compose.yml`)

---

## Prerequisites

- **Node.js:** v20+ (verified with `v24.21.0`)
- **npm:** v10+ (verified with `11.19.0`)
- **Docker Desktop** *(optional, for running both services via `docker compose`)*

---

## Installation & Setup

1. Clone or open the project root (`c:\SnehaAcharya-Portfolio`).
2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Install backend dependencies:
   ```bash
   cd ../backend
   npm install
   ```
4. *(Optional)* Copy `backend/.env.example` to `backend/.env` if you want custom values:
   ```bash
   cp .env.example .env
   ```

---

## How to Run the Frontend

From the `frontend/` directory:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to Run the Backend

From the `backend/` directory:

```bash
npm run dev
```

- **API Base URL:** [http://localhost:3001/api](http://localhost:3001/api)
- **Interactive Swagger UI:** [http://localhost:3001/api/docs](http://localhost:3001/api/docs)
- **Live OpenAPI JSON:** [http://localhost:3001/api/docs-json](http://localhost:3001/api/docs-json)
- **Static OpenAPI 3.0 Spec File:** [backend/openapi.json](file:///c:/SnehaAcharya-Portfolio/backend/openapi.json)

---

## How to Run with Docker

From the project root (`c:\SnehaAcharya-Portfolio`):

```bash
docker compose up --build
```

- Docker builds both production images (`backend` + `frontend`), waits for `GET /api/health` to pass, and serves:
  - **Frontend:** [http://localhost:3000](http://localhost:3000)
  - **Backend API:** [http://localhost:3001/api](http://localhost:3001/api)
  - **Swagger UI:** [http://localhost:3001/api/docs](http://localhost:3001/api/docs)
- To stop and remove the containers:

```bash
docker compose down
```

---

## Available Scripts

### Frontend (`frontend/`)

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with hot reload |
| `npm run build` | Builds the optimized production bundle |
| `npm run start` | Runs the production server after `npm run build` |
| `npm run lint` | Runs ESLint (`eslint-config-next`) to catch code and React issues |

### Backend (`backend/`)

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Starts the NestJS dev server with `nodemon` + `babel-node` auto-reload |
| `npm run build` | Compiles `backend/src/` into `backend/dist/` via Babel |
| `npm start` | Runs the compiled production build (`node dist/main.js`) |

---

## Environment Variables

### Frontend (`frontend/.env.example`)

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:3001/api` | Base URL for NestJS backend API calls from `portfolioService.js` |

### Backend (`backend/.env.example`)

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `PORT` | `3001` | Port the NestJS HTTP server listens on |
| `API_PREFIX` | `api` | Global route prefix applied to all controllers (`/api/...`) |
| `FRONTEND_ORIGIN` | `http://localhost:3000` | Allowed Next.js origin for CORS requests |

---

## Available API Endpoints

All successful responses are wrapped by `ResponseInterceptor` in `{ "success": true, "data": ..., "timestamp": "..." }`, and errors are formatted by `HttpExceptionFilter` as `{ "success": false, "statusCode": ..., "message": ..., "path": ..., "timestamp": "..." }`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/portfolio` | Full portfolio payload (navigation, hero, philosophy, projects, experience, contact) |
| `GET` | `/api/portfolio/navigation` | Header and footer navigation links |
| `GET` | `/api/profile/hero` | Hero badges, headline, bio, stat text, and portrait metadata |
| `GET` | `/api/profile/philosophy` | Philosophy section quote and engineering pillars |
| `GET` | `/api/profile/contact` | Direct email, phone, and social links |
| `GET` | `/api/projects` | Selected projects list (`?tag=React` filters by tech stack tag) |
| `GET` | `/api/projects/tools` | Reporting (`Azure DevOps`) and Deployment (`Jenkins`, `Docker`) tools |
| `GET` | `/api/projects/:id` | Single project details by ID (returns `404` JSON error if missing) |
| `GET` | `/api/experience` | Role timeline and skill pillars (fetched live by `PortfolioSections`) |
| `GET` | `/api/experience/skills` | Skill pillars breakdown only |

### Frontend–Backend Live API Mapping

The frontend does **not** load `frontend/src/data/portfolioData.js` at runtime. Instead:
- **`Header.js` & `Footer.js`** (`useNavigationData`) call `GET /api/portfolio/navigation`
- **`PortfolioSections.js`** (`usePortfolioData` via `Promise.all`) calls:
  - `GET /api/profile/hero` → `HeroSection`
  - `GET /api/profile/philosophy` → `PhilosophySection`
  - `GET /api/projects` → `SelectedWorksSection`
  - `GET /api/experience` → `ResumeSection`
  - `GET /api/profile/contact` → `ContactSection`
- If the backend is offline, `PortfolioSections` shows a **Retry API Connection** prompt instead of stale static copy.

### What `backend/openapi.json` Is Used For
- **Postman / API Client Import:** Import `backend/openapi.json` into Postman, Insomnia, or Bruno to auto-generate all 11 `GET` requests.
- **Offline Preview:** Open in any OpenAPI / Swagger viewer without running the server.
- **Frontend–Backend Contract & QA Testing:** Documents exact query/path parameters (`?tag=`, `:id`) and response/error envelopes so frontend code and automated API tests stay aligned.

---

## Current Progress

- [x] Project foundation & centralized Design System (`tokens.css` + Tailwind `@theme`)
- [x] Responsive `Header`, `HeroSection`, and `Footer`
- [x] Section 01: Philosophy & Mindset (`#vision`)
- [x] Section 02: Selected Projects & Impact (`#selected-works`)
- [x] Section 03: Experience Timeline & Skills (`#resume`)
- [x] Section 04: Contact (`#contact`)
- [x] Interactive animations (`useMouseParallax`, `useScrollProgress`, `InteractiveSticker`, `MotionToggle`)
- [x] NestJS (JavaScript) Backend architecture & Swagger/OpenAPI docs (`backend/`)
- [x] Connected Next.js frontend to individual NestJS endpoints (`GET /api/portfolio/navigation`, `/api/profile/hero`, `/api/profile/philosophy`, `/api/projects`, `/api/experience`, `/api/profile/contact`) with loading skeleton & retry UI
- [x] Multi-stage Dockerfiles & Docker Compose setup (`frontend/Dockerfile`, `backend/Dockerfile`, `docker-compose.yml`)
- [ ] Interactive Contact Form (`POST /api/contact`) + validation/database integration (next step)
