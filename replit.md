# InterviewPrep — Technical Interview Sandbox

## Overview
A full-stack web-based interactive technical interview preparation sandbox. Users can practice SQL, Java Streams, CompletableFuture, ExecutorService, and NoSQL pattern challenges in a Monaco editor-powered IDE.

## Architecture
- **Frontend**: React + TypeScript + Vite + Wouter routing
- **Backend**: Express.js (Node.js) with TypeScript
- **Code Editors**: @monaco-editor/react
- **Styling**: Tailwind CSS + Shadcn UI components

## Key Features
- Interactive Monaco code editor for all challenges
- Real code execution: SQL (better-sqlite3), Java (JDK 21), NoSQL (vm sandbox)
- Challenge browsing via sidebar with category grouping
- Smart hint system analyzing user code and providing targeted feedback
- Dark/light mode toggle
- Challenge shuffling within same category or globally
- Pass/fail detection for all challenges

## Project Structure
```
shared/
  schema.ts         - TypeScript types (Challenge, ExecuteResult, HintResult, etc.)
  challenges.ts     - All challenge data (SQL, Java Streams, CF, ES, NoSQL)

server/
  index.ts          - Express server entry point
  routes.ts         - API routes (/api/challenges, /api/execute, /api/hint)
  storage.ts        - In-memory user storage (unused for challenges)
  executor/
    sqlExecutor.ts  - better-sqlite3 SQL execution with table formatting
    javaExecutor.ts - JDK javac/java compilation and execution
    nosqlExecutor.ts - MongoDB-like JavaScript sandbox execution

client/src/
  App.tsx           - Root with SidebarProvider + routing
  pages/
    home.tsx        - Landing page with category cards
    sandbox.tsx     - Main IDE page (description + editor + output/hints)
  components/
    app-sidebar.tsx  - Category/challenge navigation sidebar
    theme-toggle.tsx - Dark/light mode toggle
```

## Challenges (18 total)
- **SQL** (5): Basic SELECT/WHERE, JOINs, GROUP BY/HAVING, Window Functions (RANK), CTEs (DENSE_RANK)
- **Java Streams** (5): filter+map, groupingBy, flatMap, sorted+limit, mapToInt+average
- **CompletableFuture** (4): supplyAsync+thenApply, thenCompose, allOf, exceptionally
- **ExecutorService** (3): Fixed thread pool, invokeAll, ScheduledExecutorService
- **NoSQL** (4): find+projection, aggregate pipeline, updateOne ($set/$push), $elemMatch, $lookup

## API Endpoints
- `GET /api/challenges` - list all challenges
- `GET /api/challenges/:id` - get single challenge
- `POST /api/execute` - execute code (body: { code, challengeId, language })
- `POST /api/hint` - get personalized hints (body: { code, challengeId, language })

## Code Execution
- **SQL**: better-sqlite3 in-memory DB, per-challenge schema setup, table-formatted output
- **Java**: writes to /tmp/java_sandbox/, compiles with javac, runs with 10s timeout
- **NoSQL**: vm.runInNewContext with MongoDB-like MockCollection/MockDb API

## Tech Stack
- React 18, TypeScript, Wouter, TanStack Query v5
- Monaco Editor, React Markdown, Remark GFM
- Express 5, better-sqlite3, JDK 21 (via nix)
- Tailwind CSS 3, Shadcn UI, lucide-react
