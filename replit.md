# DevPractice — Skill Workbench

## Overview
A full-stack web-based coding practice workbench organized as **Area → Skill → Exercise**. Users explore Java, SQL, Spring, and more in a Monaco editor IDE with real code execution. Supports GitHub OAuth login and per-user progress tracking. The feel is a personal skill workbench — not a course to complete.

## Architecture
- **Frontend**: React + TypeScript + Vite + Wouter routing
- **Backend**: Express.js (Node.js) with TypeScript
- **Database**: PostgreSQL via Drizzle ORM (node-postgres)
- **Auth**: GitHub OAuth via passport-github2
- **Code Editors**: @monaco-editor/react
- **Styling**: Tailwind CSS + Shadcn UI components

## Taxonomy
- **Area**: broad domain (Core Java, Databases, Spring & Spring Boot)
- **Skill**: specific capability within an area (Streams, Concurrency, SQL — DML, Controllers, etc.)
- **Exercise**: a single hands-on coding problem
- **Concepts**: (formerly "tags") specific methods/patterns/keywords each exercise teaches

## Key Features
- 49 exercises across 3 areas and 11 skills
- Interactive Monaco code editor
- Real code execution: SQL (better-sqlite3), Java (JDK 21)
- GitHub OAuth authentication with avatar display
- Per-user progress tracking (quiet checkmarks, no progress bars)
- Three-level sidebar navigation (Area → Skill → Exercise)
- Smart hint system analyzing user code
- Dark/light mode toggle
- Exercise shuffling within area or globally
- Backward compatibility: old `/challenge/:id` URLs redirect to `/exercise/:id`

## Project Structure
```
shared/
  schema.ts              - Drizzle tables + TypeScript types (Exercise, Area, Skill, etc.)
  exercises/
    index.ts             - Exports all exercises, lookup functions, old→new ID aliases
    core-java.ts         - 20 exercises: Streams (7), Concurrency (8), Collections (5)
    databases.ts         - 15 exercises: SQL DDL (3), SQL DML (7), NoSQL Patterns (5)
    spring.ts            - 14 exercises: Controllers (4), Services (3), Repository (2), ORM (3), Caching (2)

server/
  index.ts               - Express entry point (setupAuth → registerRoutes)
  auth.ts                - GitHub OAuth (passport-github2, session management)
  routes.ts              - API routes (exercises, execute, hint, auth, progress)
  storage.ts             - Drizzle ORM storage layer with PostgreSQL
  executor/
    sqlExecutor.ts       - better-sqlite3 in-memory SQL execution (supports multi-statement DDL)
    javaExecutor.ts      - JDK javac/java compilation and execution

client/src/
  App.tsx                - Root with SidebarProvider + routing (/exercise/:id, /challenge/:id redirect)
  hooks/
    use-auth.ts          - useAuth() + useProgress() hooks (TanStack Query)
  pages/
    home.tsx             - Landing page with Area cards + skill breakdowns
    sandbox.tsx          - Main IDE page (description + editor + output/hints)
  components/
    app-sidebar.tsx      - Three-level collapsible navigation (Area → Skill → Exercise)
    user-menu.tsx        - GitHub login button / user avatar dropdown
    theme-toggle.tsx     - Dark/light mode toggle
```

## Database Tables
- **users**: id (serial PK), githubId (text, unique), username, displayName, avatarUrl
- **challenge_progress**: id (serial PK), userId (FK→users), challengeId (text), completedAt

## Exercise ID Format
`{area}.{skill}.{exercise-slug}` — e.g. `core-java.streams.filter-transform`, `databases.sql-dml.basic-select`

Old IDs (sql-001, streams-001, etc.) are aliased in `shared/exercises/index.ts` so existing progress isn't lost.

## Exercises (49 total)
### Core Java (20)
- **Streams** (7): filter+map, groupingBy, flatMap, top-N sorting, statistics, reduce, partitioning
- **Concurrency** (8): fixed thread pool, invokeAll, scheduled tasks, supplyAsync, thenCompose, allOf, exceptionally, thenCombine
- **Collections** (5): HashMap ops, frequency counter, stack/queue, TreeMap/NavigableMap, PriorityQueue

### Databases (15)
- **SQL DDL** (3): CREATE TABLE, ALTER TABLE, foreign keys
- **SQL DML** (7): basic SELECT, JOINs, GROUP BY/HAVING, window functions, CTEs, subqueries, CASE
- **NoSQL Patterns** (5): document queries, aggregation, updates, nested arrays, $lookup joins (all in Java)

### Spring & Spring Boot (14)
- **Controllers** (4): REST GET, POST, exception handling, query params
- **Services** (3): service layer, transactions, DTO mapping
- **Repository** (2): JPA queries, custom JPQL
- **ORM** (3): entity mapping, one-to-many, many-to-many
- **Caching** (2): @Cacheable, @CacheEvict

Spring exercises use simulated `@interface` annotations that compile with standard javac. Validation uses Java reflection.

## API Endpoints
- `GET /api/exercises` - list all exercises
- `GET /api/exercises/:id` - get single exercise (supports old IDs via alias)
- `GET /api/challenges` / `GET /api/challenges/:id` - backward compat aliases
- `POST /api/execute` - execute code (body: code, challengeId, executionType)
- `POST /api/hint` - get personalized hints
- `GET /api/auth/github` / `GET /api/auth/github/callback` - GitHub OAuth
- `GET /api/auth/me` - get current user (or null)
- `POST /api/auth/logout` - log out
- `GET /api/progress` - get completed exercise IDs (authed only)

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` - GitHub OAuth app credentials
- `SESSION_SECRET` - Express session secret

## Code Execution
- **SQL**: better-sqlite3 in-memory DB, supports multi-statement (DDL + DML + SELECT), table-formatted output
- **Java**: writes to /tmp/java_sandbox/, compiles with javac, runs with 10s timeout

## Critical Notes
- `server/auth.ts` has `app.set("trust proxy", 1)` and `cookie: { secure: "auto" }` — required for production
- `setupAuth(app)` must be called BEFORE `registerRoutes()` in server/index.ts
- Session table created via SQL in `ensureSessionTable()` (not file-based)
- Progress records store exercise IDs as strings in `challenge_progress.challengeId`
