# InterviewPrep — Technical Interview Sandbox

## Overview
A full-stack web-based interactive technical interview preparation sandbox. Users can practice SQL, Java Streams, CompletableFuture, ExecutorService, and NoSQL pattern challenges in a Monaco editor-powered IDE. Supports GitHub OAuth login and per-user progress tracking.

## Architecture
- **Frontend**: React + TypeScript + Vite + Wouter routing
- **Backend**: Express.js (Node.js) with TypeScript
- **Database**: PostgreSQL via Drizzle ORM (node-postgres)
- **Auth**: GitHub OAuth via passport-github2
- **Code Editors**: @monaco-editor/react
- **Styling**: Tailwind CSS + Shadcn UI components

## Key Features
- Interactive Monaco code editor for all challenges
- Real code execution: SQL (better-sqlite3), Java (JDK 21), NoSQL (vm sandbox)
- GitHub OAuth authentication with avatar display
- Per-user progress tracking (challenges marked complete on successful submission)
- Progress indicators: sidebar checkmarks, home page progress bars, challenge "Done" badges
- Challenge browsing via sidebar with category grouping
- Smart hint system analyzing user code and providing targeted feedback
- Dark/light mode toggle
- Challenge shuffling within same category or globally

## Project Structure
```
shared/
  schema.ts         - Drizzle tables (users, challengeProgress) + TypeScript types
  challenges.ts     - All challenge data (SQL, Java Streams, CF, ES, NoSQL)

server/
  index.ts          - Express server entry point (setupAuth → registerRoutes)
  auth.ts           - GitHub OAuth (passport-github2, session management)
  routes.ts         - API routes (challenges, execute, hint, auth, progress)
  storage.ts        - Drizzle ORM storage layer with PostgreSQL
  executor/
    sqlExecutor.ts  - better-sqlite3 SQL execution with table formatting
    javaExecutor.ts - JDK javac/java compilation and execution
    nosqlExecutor.ts - MongoDB-like JavaScript sandbox execution

client/src/
  App.tsx           - Root with SidebarProvider + routing + UserMenu
  hooks/
    use-auth.ts     - useAuth() + useProgress() hooks (TanStack Query)
  pages/
    home.tsx        - Landing page with category cards + progress bars
    sandbox.tsx     - Main IDE page (description + editor + output/hints)
  components/
    app-sidebar.tsx  - Category/challenge navigation with progress checkmarks
    user-menu.tsx    - GitHub login button / user avatar dropdown
    theme-toggle.tsx - Dark/light mode toggle
```

## Database Tables
- **users**: id (serial), githubId (varchar, unique), username, displayName, avatarUrl
- **challengeProgress**: id (serial), userId (FK→users), challengeId, completedAt

## Challenges (22 total)
- **SQL** (5): Basic SELECT/WHERE, JOINs, GROUP BY/HAVING, Window Functions (RANK), CTEs (DENSE_RANK)
- **Java Streams** (5): filter+map, groupingBy, flatMap, sorted+limit, mapToInt+average
- **CompletableFuture** (4): supplyAsync+thenApply, thenCompose, allOf, exceptionally
- **ExecutorService** (3): Fixed thread pool, invokeAll, ScheduledExecutorService
- **NoSQL** (5): Document queries, aggregation pipelines, update patterns, nested array queries ($elemMatch), $lookup joins — all implemented in Java using Streams + Maps to simulate MongoDB driver patterns

Starter code is minimal (imports + data setup + "// Your code here") to avoid giving away the solution structure.

## API Endpoints
- `GET /api/challenges` - list all challenges
- `GET /api/challenges/:id` - get single challenge
- `POST /api/execute` - execute code (marks challenge complete for authed users on pass)
- `POST /api/hint` - get personalized hints
- `GET /api/auth/github` - initiate GitHub OAuth
- `GET /api/auth/github/callback` - OAuth callback
- `GET /api/auth/me` - get current user (or null)
- `POST /api/auth/logout` - log out
- `GET /api/progress` - get completed challenge IDs (authed only)

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` - GitHub OAuth app credentials
- `SESSION_SECRET` - Express session secret

## Code Execution
- **SQL**: better-sqlite3 in-memory DB, per-challenge schema setup, table-formatted output
- **Java**: writes to /tmp/java_sandbox/, compiles with javac, runs with 10s timeout
- **NoSQL**: vm.runInNewContext with MongoDB-like MockCollection/MockDb API

## Tech Stack
- React 18, TypeScript, Wouter, TanStack Query v5
- Monaco Editor, React Markdown, Remark GFM
- Express 5, Drizzle ORM, node-postgres, better-sqlite3, JDK 21 (via nix)
- Passport.js + passport-github2
- Tailwind CSS 3, Shadcn UI, lucide-react, react-icons
