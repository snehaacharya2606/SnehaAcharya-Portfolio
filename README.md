# Sneha Acharya — Portfolio Backend (NestJS in JavaScript)

Modular **NestJS** backend built purely in **JavaScript** (compiled via Babel) to represent and serve all portfolio data consumed by the Next.js frontend.

---

## Project Structure (`backend` branch)

```text
SnehaAcharya-Portfolio/
├── .gitignore
├── README.md
├── LEARNING.md
└── backend/
    ├── package.json
    ├── babel.config.json
    ├── openapi.json                         # Static OpenAPI 3.0 Swagger specification
    ├── .env.example
    └── src/
        ├── main.js                              # App bootstrap, /api prefix, CORS, global filter/interceptor, Swagger
        ├── app.module.js                        # Root module + GET /api/health
        ├── config/
        │   ├── app.config.js                    # Centralized port, CORS origin, and API prefix config
        │   └── swagger.config.js                # Interactive Swagger UI setup at /api/docs
        ├── common/
        │   ├── filters/
        │   │   └── http-exception.filter.js     # Consistent JSON error formatting
        │   └── interceptors/
        │       └── response.interceptor.js      # Wraps responses in { success, data, timestamp }
        └── modules/
            ├── portfolio/                       # Shared portfolio store & aggregated endpoints
            │   ├── data/portfolio.data.js
            │   ├── portfolio.module.js
            │   ├── portfolio.controller.js
            │   └── portfolio.service.js
            ├── profile/                         # Hero, philosophy & contact endpoints
            │   ├── profile.module.js
            │   ├── profile.controller.js
            │   └── profile.service.js
            ├── projects/                        # Selected works, tag filtering & tools endpoints
            │   ├── projects.module.js
            │   ├── projects.controller.js
            │   └── projects.service.js
            └── experience/                      # Experience timeline & skill pillars endpoints
                ├── experience.module.js
                ├── experience.controller.js
                └── experience.service.js
```

---

## Technologies Used

- **Framework:** NestJS 11 (`@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`)
- **Language:** Pure JavaScript (ES Modules + Decorators compiled via `@babel/core`, `@babel/node`, `@babel/plugin-proposal-decorators`, `@babel/plugin-transform-class-properties`)
- **API Docs:** `@nestjs/swagger` + `swagger-ui-express` + static `backend/openapi.json` (OpenAPI 3.0.3)
- **Dev Tooling:** `nodemon`
- **Runtime:** Node.js v20+ (`v24.21.0`)

---

## Prerequisites

- **Node.js:** v20+
- **npm:** v10+

---

## Installation & Setup

1. Ensure you are on the `backend` branch and enter the `backend/` folder:
   ```bash
   cd backend
   npm install
   ```
2. *(Optional)* Copy `.env.example` to `.env` inside `backend/` if you want custom values:
   ```bash
   cp .env.example .env
   ```

---

## Environment Variables

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `PORT` | `3001` | Port the NestJS HTTP server listens on |
| `API_PREFIX` | `api` | Global route prefix applied to all controllers (`/api/...`) |
| `FRONTEND_ORIGIN` | `http://localhost:3000` | Allowed Next.js origin for CORS requests |

---

## How to Run the Backend

From inside the `backend/` directory:

- **Development (with auto-reload via `nodemon` + `babel-node`):**
  ```bash
  npm run dev
  ```
- **Production Build & Start:**
  ```bash
  npm run build
  npm start
  ```

---

## Available Scripts

Run inside `backend/`:

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `nodemon --watch src --exec npx babel-node src/main.js` | Starts the NestJS dev server with Babel compilation and auto-reload |
| `npm run build` | `babel src -d dist` | Compiles `backend/src/` into plain Node.js files in `backend/dist/` |
| `npm start` | `node dist/main.js` | Runs the compiled production build |

---

## Available API Endpoints

All successful responses are wrapped by `ResponseInterceptor`:
```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2026-12-07T17:40:00.000Z"
}
```

Any thrown error is formatted consistently by `HttpExceptionFilter`:
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Project with id \"unknown\" was not found",
  "path": "/api/projects/unknown",
  "timestamp": "2026-12-07T17:40:00.000Z"
}
```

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
| `GET` | `/api/experience` | Role timeline and skill pillars |
| `GET` | `/api/experience/skills` | Skill pillars breakdown only |

---

## Swagger / OpenAPI Documentation

- **Interactive Swagger UI:** [http://localhost:3001/api/docs](http://localhost:3001/api/docs) *(live browser testing when backend is running)*
- **Live OpenAPI JSON:** [http://localhost:3001/api/docs-json](http://localhost:3001/api/docs-json)
- **Static OpenAPI 3.0 Spec File:** [backend/openapi.json](file:///c:/SnehaAcharya-Portfolio/backend/openapi.json)

### What `openapi.json` Is Used For
- **Postman / API Client Import:** Import `backend/openapi.json` into Postman, Insomnia, or Bruno to auto-generate all 11 `GET` requests.
- **Offline Preview:** Open in any OpenAPI / Swagger viewer without running the server.
- **Frontend–Backend Contract & QA Testing:** Documents exact query/path parameters (`?tag=`, `:id`) and response/error envelopes so frontend code and automated API tests stay aligned.

---

## Frontend Integration Notes

- CORS is enabled in `backend/src/main.js` for `FRONTEND_ORIGIN` (`http://localhost:3000` by default), allowing the Next.js frontend to fetch `/api/portfolio`, `/api/projects`, `/api/experience`, and `/api/profile/*` directly.
