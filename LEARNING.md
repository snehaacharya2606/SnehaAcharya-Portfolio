# LEARNING.md — NestJS Backend Learning Guide (JavaScript)

This guide explains every **NestJS** and backend architecture concept actually implemented on the `backend` branch, written for learning full-stack JavaScript development step by step.

---

## Table of Contents
1. [NestJS Architecture Overview & `GET` Request Lifecycle](#1-nestjs-architecture-overview--get-request-lifecycle)
2. [NestJS Core Concepts Implemented](#2-nestjs-core-concepts-implemented)
3. [Common Layer (Interceptors & Exception Filters)](#3-common-layer-interceptors--exception-filters)
4. [JavaScript Setup, Swagger & API Contract](#4-javascript-setup-swagger--api-contract)

---

## 1. NestJS Architecture Overview & `GET` Request Lifecycle

NestJS organizes backend code into **three clear layers**:
1. **Modules (`*.module.js`)** — Group related features together and connect dependencies.
2. **Controllers (`*.controller.js`)** — Receive incoming HTTP requests (`GET`, `POST`, etc.) and return responses.
3. **Services (`*.service.js`)** — Hold business logic and data access (kept completely separate from HTTP route code).

### 1.1 Startup Wiring (Before Any Request Arrives)
1. `backend/src/main.js` calls `NestFactory.create(AppModule)`.
2. `AppModule` (`backend/src/app.module.js`) loads `PortfolioModule`, `ProfileModule`, `ProjectsModule`, and `ExperienceModule`.
3. Inside `ProjectsModule` (`backend/src/modules/projects/projects.module.js`), NestJS reads `imports: [PortfolioModule]`, creates `ProjectsService` with `PortfolioService` injected (`@Dependencies(PortfolioService)`), and creates `ProjectsController` with `ProjectsService` injected.
4. `main.js` applies the global `/api` prefix (`setGlobalPrefix`), enables CORS (`enableCors`), registers `ResponseInterceptor` and `HttpExceptionFilter`, sets up Swagger UI (`/api/docs`), and starts listening on port `3001`.

### 1.2 Step-by-Step Flow of a `GET` Request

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

1. **CORS & Global Prefix (`main.js`):** Express receives the request, checks the allowed `FRONTEND_ORIGIN`, and strips `/api`.
2. **Route & Parameter Binding (`projects.controller.js`):** Matches `@Controller("projects")` and `@Get()`, while `@Bind(Query("tag"))` passes `"React"` into `getProjects(tag)`. *(Static routes like `@Get("tools")` are declared before `@Get(":id")` so `"tools"` is never mistaken for an ID.)*
3. **Interceptor Entry (`response.interceptor.js`):** Calls `next.handle()` to invoke the controller handler.
4. **Controller → Service → Data (`projects.service.js` → `portfolio.service.js`):** The controller delegates filtering/lookup logic to `ProjectsService`, which fetches the `selectedWorks` slice from `PortfolioService` (`portfolio.data.js`).
5. **Success vs. Error Output:**
   - **Success:** `ResponseInterceptor`'s RxJS `pipe(map(...))` wraps the result in `{ success: true, data, timestamp }` (`200 OK`).
   - **Error:** If `ProjectsService.getProjectById()` throws `NotFoundException`, NestJS bypasses `ResponseInterceptor` and passes the error to `HttpExceptionFilter` (`http-exception.filter.js`), which sends `{ success: false, statusCode: 404, message, path, timestamp }`.

---

## 2. NestJS Core Concepts Implemented

### 2.1 Modules (`@Module`)
1. **Concept:** A NestJS **Module** is an organizational unit marked with `@Module({ ... })`.
2. **Purpose:** Keeps each feature (`portfolio`, `profile`, `projects`, `experience`) self-contained so the backend stays easy to scale.
3. **Problem:** Putting every route and helper in one giant `server.js` file quickly becomes messy as an app grows.
4. **Implementation:** `src/app.module.js` and `src/modules/portfolio/portfolio.module.js`.
   ```javascript
   @Module({
     controllers: [PortfolioController],
     providers: [PortfolioService],
     exports: [PortfolioService],
   })
   export class PortfolioModule {}
   ```
5. **Line-by-line explanation:**
   - `controllers`: Registers HTTP route handlers belonging to this module.
   - `providers`: Registers services that NestJS can create and inject.
   - `exports: [PortfolioService]`: Shares `PortfolioService` so other modules (`ProfileModule`, `ProjectsModule`, `ExperienceModule`) can import `PortfolioModule` and reuse the same single source of truth.
6. **Code example:**
   ```javascript
   @Module({
     imports: [PortfolioModule],
     controllers: [ExperienceController],
     providers: [ExperienceService],
   })
   export class ExperienceModule {}
   ```
7. **Project connection:** `AppModule` imports `PortfolioModule`, `ProfileModule`, `ProjectsModule`, and `ExperienceModule`.
8. **Alternatives:** Plain Express router files (requires manual wiring of services and dependencies).
9. **Key takeaways:** Every feature gets its own Module, and `exports` controls what a module shares with the rest of the app.

---

### 2.2 Controllers, REST Routes, `@Bind`, `@Query`, and `@Param`
1. **Concept:** **Controllers** map URL paths and HTTP methods (`@Get`) to JavaScript methods, using `@Bind(...)` to pass route and query parameters in pure JavaScript.
2. **Purpose:** Defines a clean REST API surface for the frontend (`/api/portfolio`, `/api/profile/...`, `/api/projects/...`, `/api/experience/...`).
3. **Problem:** In TypeScript NestJS, developers write parameter decorators like `getProjects(@Query("tag") tag)`. However, pure JavaScript + Babel does **not** support TypeScript parameter decorators—using `@` inside function parameters throws `SyntaxError: Invalid or unexpected token`.
4. **Implementation:** `backend/src/modules/projects/projects.controller.js`.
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
5. **Line-by-line explanation:**
   - `@Controller("projects")` combined with `app.setGlobalPrefix("api")` in `main.js` sets the base URL to `/api/projects`.
   - `@Bind(Query("tag"))` is a **method decorator** (which Babel supports cleanly!) that extracts `?tag=React` and passes it as the `tag` argument to `getProjects(tag)`.
   - `@Get("tools")` is placed **before** `@Get(":id")` — if `:id` came first, `/api/projects/tools` would mistakenly look for a project whose ID is `"tools"`!
   - `@Bind(Param("id"))` extracts dynamic URL segments such as `/api/projects/fullstack-commerce` and passes it as `id` to `getProjectById(id)`.
6. **Project connection:** Each frontend section has matching backend endpoints (`Hero`, `Philosophy`, `Contact`, `Projects`, `Experience`).
7. **Key takeaways:** Keep controllers thin, always declare static routes before `:id` routes, and in pure JavaScript NestJS always use `@Bind(Query(...))`, `@Bind(Param(...))`, or `@Bind(Body())` above the method instead of parameter decorators.

---

### 2.3 Services (`@Injectable`) & Dependency Injection (`@Dependencies`)
1. **Concept:** **Services** hold application logic, and **Dependency Injection (DI)** lets NestJS automatically create and pass them into constructors.
2. **Purpose:** Keeps data filtering, lookups, and error checks reusable and testable outside HTTP handlers.
3. **Problem:** In TypeScript NestJS, DI reads constructor parameter types automatically—but pure **JavaScript** does not have TypeScript parameter types at runtime.
4. **Implementation:** `src/modules/projects/projects.service.js` and `projects.controller.js`.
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
5. **Line-by-line explanation:**
   - `@Injectable()` marks the class so NestJS's DI container can manage its lifecycle.
   - `@Dependencies(PortfolioService)` tells NestJS in **pure JavaScript** which provider to pass as the first argument to `constructor(portfolioService)`.
   - Inside `getProjectById(id)`, if no project matches, the service throws `new NotFoundException(...)` so NestJS returns an HTTP `404`.
6. **Project connection:** `PortfolioService` is created once by NestJS and injected into `ProfileService`, `ProjectsService`, and `ExperienceService`.
7. **Alternatives:** Manually instantiating `new PortfolioService()` inside every file (creates duplicate instances and makes swapping in PostgreSQL harder later).
8. **Key takeaways:** In JavaScript NestJS, pair `@Injectable()` / `@Controller()` with `@Dependencies(...)` so NestJS knows what to inject into `constructor(...)`.

---

## 3. Common Layer (Interceptors & Exception Filters)

### 3.1 Response Interceptor (`ResponseInterceptor`)
1. **Concept:** A NestJS **Interceptor** wraps controller execution before and after a route runs.
2. **Purpose:** Automatically wraps every successful response in a consistent `{ success: true, data, timestamp }` envelope.
3. **Problem:** Without an interceptor, every controller method would manually repeat `{ success: true, data: ... }`.
4. **Implementation:** `src/common/interceptors/response.interceptor.js`.
   ```javascript
   @Injectable()
   export class ResponseInterceptor {
     intercept(context, next) {
       return next.handle().pipe(
         map((data) => ({
           success: true,
           data,
           timestamp: new Date().toISOString(),
         }))
       );
     }
   }
   ```
5. **Line-by-line explanation:**
   - `next.handle()` runs the controller method and returns an RxJS Observable stream.
   - `map((data) => ...)` transforms the raw return value from the controller into `{ success: true, data, timestamp }`.
6. **Project connection:** Registered globally in `src/main.js` via `app.useGlobalInterceptors(new ResponseInterceptor())`.
7. **Key takeaways:** Interceptors let controllers return clean plain objects while guaranteeing a uniform API contract for the frontend.

---

### 3.2 Exception Handling (`HttpExceptionFilter` & `NotFoundException`)
1. **Concept:** A global **Exception Filter** catches errors thrown anywhere in the app and formats the HTTP error JSON.
2. **Purpose:** Ensures errors (such as requesting `/api/projects/unknown-id`) return `{ success: false, statusCode: 404, message, path, timestamp }`.
3. **Implementation:** `src/common/filters/http-exception.filter.js` and `projects.service.js`.
   ```javascript
   @Catch()
   export class HttpExceptionFilter {
     catch(exception, host) {
       const ctx = host.switchToHttp();
       const response = ctx.getResponse();
       const request = ctx.getRequest();
       ...
     }
   }
   ```
4. **Line-by-line explanation:**
   - `@Catch()` with no arguments catches all unhandled exceptions.
   - `host.switchToHttp()` gives access to Express's `request` and `response` objects.
   - If the error is a NestJS `HttpException` (like `NotFoundException`), we preserve its HTTP status (`404`); otherwise we safely return `500`.
5. **Project connection:** Registered globally in `src/main.js` via `app.useGlobalFilters(new HttpExceptionFilter())`.
6. **Key takeaways:** Throw built-in NestJS exceptions (`NotFoundException`, `BadRequestException`) inside Services and let a global filter format every error consistently.

---

## 4. JavaScript Setup, Swagger & API Contract

### 4.1 Running Decorators in Pure JavaScript (`backend/babel.config.json`)
1. **Concept:** Using **Babel** (a JavaScript compiler) inside `backend/` so NestJS decorators (`@Module`, `@Controller`, `@Get`, `@Dependencies`, `@ApiTags`) work in pure JavaScript without TypeScript.
2. **Purpose:** Standard Node.js cannot execute `@` decorator syntax natively. Meanwhile, the Next.js frontend uses Next.js's built-in **SWC** compiler—so Babel lives **only** inside `backend/`.
3. **Implementation:** `backend/babel.config.json` and `backend/package.json`.
   ```json
   {
     "presets": [
       ["@babel/preset-env", { "targets": { "node": "current" } }]
     ],
     "plugins": [
       ["@babel/plugin-proposal-decorators", { "legacy": true }],
       ["@babel/plugin-transform-class-properties", { "loose": true }]
     ]
   }
   ```
4. **Line-by-line explanation:**
   - `@babel/preset-env` with `"targets": { "node": "current" }` converts ES module `import`/`export` syntax for your installed Node.js version without unnecessary legacy polyfills.
   - `@babel/plugin-proposal-decorators` with `{ "legacy": true }` compiles class and method decorators into the format NestJS + `reflect-metadata` expect.
   - `@babel/plugin-transform-class-properties` with `{ "loose": true }` is the required companion plugin when using legacy decorators.
5. **Key takeaways:** `npm run dev` inside `backend/` runs `src/main.js` through `babel-node` with `nodemon` auto-reload, while `npm run build` compiles `backend/src/` into `backend/dist/` for `npm start` (`node dist/main.js`).

---

### 4.2 Global Prefix & CORS (`src/main.js` & `src/config/app.config.js`)
1. **Concept:** Prefixing every API route with `/api` and configuring Cross-Origin Resource Sharing (`CORS`).
2. **Purpose:** Allows the Next.js frontend (`http://localhost:3000`) to safely call the NestJS backend (`http://localhost:3001/api/...`) without browser origin blocking.
3. **Implementation:** `src/main.js`:
   ```javascript
   app.setGlobalPrefix(appConfig.apiPrefix);
   app.enableCors({
     origin: appConfig.frontendOrigin,
     methods: ["GET", "POST", "OPTIONS"],
   });
   ```
4. **Key takeaways:** Browsers block cross-port requests (`3000` → `3001`) unless the backend explicitly enables CORS for the frontend origin.

---

### 4.3 Swagger / OpenAPI Documentation (`@nestjs/swagger`)
1. **Concept:** **Swagger (OpenAPI)** automatically generates an interactive API webpage (`/api/docs`) and machine-readable schema (`/api/docs-json`) directly from your NestJS controllers.
2. **Purpose:** Lets frontend developers, QA engineers, and reviewers inspect every endpoint, query parameter, and response status—and click **"Try it out"** right in the browser without Postman.
3. **Problem:** Manually maintaining API docs in a text file quickly goes stale when routes or query parameters change.
4. **Implementation:** `backend/src/config/swagger.config.js`, `backend/src/main.js`, controller decorators, and `backend/openapi.json`.
   ```javascript
   // backend/src/config/swagger.config.js
   const config = new DocumentBuilder()
     .setTitle("Sneha Acharya Portfolio API")
     .setVersion("1.0.0")
     .build();

   const document = SwaggerModule.createDocument(app, config);
   SwaggerModule.setup("docs", app, document, { useGlobalPrefix: true });
   ```
   ```javascript
   // Method-level Swagger decorators in ProjectsController (Babel-safe in JS)
   @Get()
   @Bind(Query("tag"))
   @ApiOperation({ summary: "Get all projects (optionally filtered by tag)" })
   @ApiQuery({ name: "tag", required: false, type: String })
   getProjects(tag) { ... }
   ```
5. **Line-by-line explanation:**
   - `DocumentBuilder` sets API metadata (title, description, version, and tag groups).
   - `SwaggerModule.createDocument(app, config)` scans every registered controller and builds the OpenAPI JSON spec.
   - `useGlobalPrefix: true` mounts Swagger under `/api/docs` (instead of `/docs`) so it respects `app.setGlobalPrefix("api")`.
   - `@ApiTags`, `@ApiOperation`, `@ApiQuery`, `@ApiParam`, and `@ApiResponse` are all class/method decorators, so Babel compiles them cleanly in pure JavaScript.
6. **Project connection:** Called inside `bootstrap()` in `backend/src/main.js`; static spec copy also saved in `backend/openapi.json`.
7. **Key takeaways:** Always pair `@Bind(Query(...))` / `@Bind(Param(...))` in JavaScript NestJS with explicit `@ApiQuery` / `@ApiParam` decorators so Swagger UI renders test inputs accurately without TypeScript types.

---

### 4.4 What `openapi.json` Is & How It Relates to Live Swagger
1. **Concept:** A static **OpenAPI 3.0** specification file (`backend/openapi.json`) vs. runtime-generated Swagger (`/api/docs` and `/api/docs-json`).
2. **Purpose:** Provides a portable, Git-tracked JSON contract describing all 11 endpoints, parameters (`?tag=`, `{id}`), and response/error schemas (`ApiSuccessEnvelope`, `ApiErrorEnvelope`).
3. **Problem:** Live `/api/docs` is only reachable while the NestJS server is running; without a static file, importing the API into Postman or viewing docs offline requires starting the server first.
4. **Implementation:** `backend/openapi.json` (mirrors all routes registered in `app.module.js` and `src/modules/**`).
5. **How it is used:**
   - **Postman / Insomnia / Bruno:** Import `backend/openapi.json` to generate all endpoints immediately.
   - **Offline Docs:** Render in VS Code OpenAPI/Swagger extensions or `editor.swagger.io`.
   - **QA Contract Validation:** Check that live API responses match the documented JSON structure.
6. **Key takeaways:** Live `/api/docs-json` updates automatically from controller decorators when the server runs; `backend/openapi.json` is an optional static snapshot for sharing, Postman import, and offline inspection.
