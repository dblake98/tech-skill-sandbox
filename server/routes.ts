import type { Express } from "express";
import { type Server } from "http";
import passport from "passport";
import { exercises, getExerciseById, getRandomExercise, resolveExerciseId } from "@shared/exercises";
import { executeSql } from "./executor/sqlExecutor";
import { executeJava } from "./executor/javaExecutor";
import { storage } from "./storage";
import { requireAuth } from "./auth";
import type { ExecuteRequest, HintRequest, ExecutionType } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/auth/github", (req, res, next) => {
    if (!process.env.GITHUB_CLIENT_ID || !process.env.GITHUB_CLIENT_SECRET) {
      return res.status(500).json({ error: "GitHub OAuth is not configured" });
    }
    passport.authenticate("github", { scope: ["user:email"] })(req, res, next);
  });

  app.get(
    "/api/auth/github/callback",
    passport.authenticate("github", { failureRedirect: "/?auth=error" }),
    (_req, res) => {
      res.redirect("/?auth=success");
    }
  );

  app.get("/api/auth/me", (req, res) => {
    if (req.isAuthenticated() && req.user) {
      res.json({ user: req.user });
    } else {
      res.json({ user: null });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        res.status(500).json({ error: "Logout failed" });
        return;
      }
      res.json({ success: true });
    });
  });

  app.get("/api/progress", requireAuth, async (req, res) => {
    try {
      const progress = await storage.getProgressByUserId(req.user!.id);
      const completedIds = progress.map((p) => resolveExerciseId(p.challengeId));
      const uniqueIds = [...new Set(completedIds)];
      res.json({ completedChallenges: uniqueIds });
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  app.get("/api/exercises", (_req, res) => {
    res.json(exercises);
  });

  app.get("/api/challenges", (_req, res) => {
    res.json(exercises);
  });

  app.get("/api/exercises/:id", (req, res) => {
    const exercise = getExerciseById(req.params.id);
    if (!exercise) {
      res.status(404).json({ error: "Exercise not found" });
      return;
    }
    res.json(exercise);
  });

  app.get("/api/challenges/:id", (req, res) => {
    const exercise = getExerciseById(req.params.id);
    if (!exercise) {
      res.status(404).json({ error: "Exercise not found" });
      return;
    }
    res.json(exercise);
  });

  app.post("/api/execute", async (req, res) => {
    const body = req.body as ExecuteRequest;
    const code = body.code;
    const challengeId = body.challengeId;
    const executionType = body.executionType || (body as any).language;

    if (!code || !challengeId) {
      res.status(400).json({ error: "Missing required fields: code, challengeId" });
      return;
    }

    const exercise = getExerciseById(challengeId);
    if (!exercise) {
      res.status(404).json({ error: "Exercise not found" });
      return;
    }

    const execType: ExecutionType = executionType || exercise.executionType;

    try {
      let result;

      if (execType === "sql") {
        result = executeSql(code, exercise);
      } else {
        result = await executeJava(code, exercise);
      }

      const resolvedId = resolveExerciseId(challengeId);
      if (result.passed && req.isAuthenticated() && req.user) {
        try {
          await storage.markChallengeComplete(req.user.id, resolvedId);
        } catch (e) {
          console.error("Failed to save progress:", e);
        }
      }

      res.json(result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      res.status(500).json({ error: msg, output: `Server Error: ${msg}`, success: false, passed: false });
    }
  });

  app.post("/api/hint", (req, res) => {
    const { code, challengeId } = req.body as HintRequest;

    const exercise = getExerciseById(challengeId);
    if (!exercise) {
      res.status(404).json({ error: "Exercise not found" });
      return;
    }

    const userCodeLength = code?.trim().length ?? 0;
    const isBlank = userCodeLength < 10 || code === exercise.starterCode.trim();

    let feedback = "";
    if (isBlank) {
      feedback = `Start with the basic structure. ${exercise.hints[0]}`;
    } else {
      feedback = analyzeCode(code, exercise);
    }

    res.json({
      feedback,
      hints: exercise.hints,
      solutionApproach: getApproachHint(exercise),
    });
  });

  return httpServer;
}

function analyzeCode(code: string, exercise: { id: string; hints: string[]; skill: string; area: string }): string {
  const e = exercise;

  if (e.area === "Databases" && (e.skill === "SQL — DDL" || e.skill === "SQL — DML")) {
    if (!code.toUpperCase().includes("SELECT") && !code.toUpperCase().includes("CREATE") && !code.toUpperCase().includes("ALTER")) {
      return "Your query needs a SQL statement. " + e.hints[0];
    }
    if (e.id.includes("basic-select") && !code.toUpperCase().includes("WHERE")) return "You need a WHERE clause to filter. " + e.hints[0];
    if (e.id.includes("join-tables") && !code.toUpperCase().includes("JOIN")) return "This exercise requires a JOIN. " + e.hints[0];
    if (e.id.includes("aggregation") && !code.toUpperCase().includes("GROUP BY")) return "Use GROUP BY to aggregate results. " + e.hints[1];
    if (e.id.includes("aggregation") && !code.toUpperCase().includes("HAVING")) return "After GROUP BY, use HAVING to filter groups. " + e.hints[1];
    if (e.id.includes("window-functions") && !code.toUpperCase().includes("OVER")) return "Window functions require the OVER() clause. " + e.hints[0];
    if (e.id.includes("cte") && !code.toUpperCase().includes("WITH")) return "Use a CTE (WITH clause) to compute ranks first. " + e.hints[0];
    if (e.id.includes("subqueries") && !code.toUpperCase().includes("SELECT") ) return "You need a subquery inside your main query. " + e.hints[0];
    if (e.id.includes("case-expressions") && !code.toUpperCase().includes("CASE")) return "Use a CASE WHEN expression for conditional logic. " + e.hints[0];
  }

  if (e.skill === "Streams") {
    if (!code.includes(".stream()")) return "Start with .stream() to create a stream pipeline. " + e.hints[0];
    if (e.id.includes("filter-transform") && !code.includes(".filter(")) return "After stream(), add .filter() to keep even numbers. " + e.hints[0];
    if (e.id.includes("filter-transform") && !code.includes(".map(")) return "After filtering, use .map() to transform each element. " + e.hints[1];
    if (e.id.includes("group-by-key") && !code.includes("groupingBy")) return "Use Collectors.groupingBy() with a classifier function. " + e.hints[0];
    if (e.id.includes("flatmap") && !code.includes("flatMap")) return "Use flatMap() to split and flatten nested elements. " + e.hints[0];
    if (e.id.includes("reduce") && !code.includes("reduce")) return "Use .reduce() with an identity and accumulator. " + e.hints[0];
    if (e.id.includes("partitioning") && !code.includes("partitioningBy")) return "Use Collectors.partitioningBy() with a predicate. " + e.hints[0];
  }

  if (e.skill === "Concurrency") {
    if (e.id.includes("supply-async") && !code.includes("supplyAsync")) return "Use CompletableFuture.supplyAsync() to start the computation. " + e.hints[0];
    if (e.id.includes("compose-async") && code.includes("thenApply") && !code.includes("thenCompose")) return "Use thenCompose() when chaining futures, not thenApply(). " + e.hints[1];
    if (e.id.includes("parallel-futures") && !code.includes("allOf")) return "Use CompletableFuture.allOf() to wait for all futures. " + e.hints[0];
    if (e.id.includes("error-handling") && !code.includes("exceptionally")) return "Use .exceptionally() to handle errors gracefully. " + e.hints[0];
    if (e.id.includes("combine-futures") && !code.includes("thenCombine")) return "Use .thenCombine() to merge two independent futures. " + e.hints[0];
    if (e.id.includes("fixed-thread-pool") && !code.includes("submit")) return "Use executor.submit(callable) to submit tasks. " + e.hints[1];
    if (e.id.includes("invoke-all") && !code.includes("invokeAll")) return "Use executor.invokeAll(taskList) to execute all tasks. " + e.hints[0];
  }

  if (e.skill === "Collections") {
    if (e.id.includes("hashmap") && !code.includes("HashMap")) return "Create a HashMap to store key-value pairs. " + e.hints[0];
    if (e.id.includes("frequency") && !code.includes("Map")) return "Use a Map to count frequencies. " + e.hints[0];
    if (e.id.includes("stack-queue") && !code.includes("ArrayDeque")) return "Use ArrayDeque for both stack and queue. " + e.hints[0];
    if (e.id.includes("treemap") && !code.includes("TreeMap")) return "Use TreeMap for sorted key operations. " + e.hints[0];
    if (e.id.includes("priority-queue") && !code.includes("PriorityQueue")) return "Use PriorityQueue with a custom Comparator. " + e.hints[0];
  }

  if (e.skill === "NoSQL Patterns") {
    if (!code.includes(".stream()")) return "Use Java Streams to process the document collections. " + e.hints[0];
    if (e.id.includes("query-documents") && !code.includes(".filter(")) return "Use .filter() to find matching documents. " + e.hints[0];
    if (e.id.includes("aggregation-pipeline") && !code.includes("groupingBy")) return "Use Collectors.groupingBy() to group documents. " + e.hints[1];
    if (e.id.includes("document-updates") && !code.includes(".put(")) return "Use .put() on the HashMap to update fields. " + e.hints[2];
    if (e.id.includes("nested-array") && !code.includes("anyMatch")) return "Use .anyMatch() to simulate $elemMatch. " + e.hints[0];
    if (e.id.includes("join-pattern") && !code.includes("toMap")) return "Build a lookup Map using Collectors.toMap(). " + e.hints[0];
  }

  if (e.area === "Spring & Spring Boot") {
    if (e.skill === "Controllers" && !code.includes("RestController") && !code.includes("ControllerAdvice")) {
      return "Add the required Spring annotations to your controller. " + e.hints[0];
    }
    if (e.skill === "Services" && !code.includes("Service") && !code.includes("Transactional")) {
      return "Add the @Service annotation to your service class. " + e.hints[0];
    }
    if (e.skill === "ORM" && !code.includes("Entity")) {
      return "Add the @Entity annotation to your class. " + e.hints[0];
    }
  }

  return `You're on the right track! ${e.hints[Math.floor(Math.random() * e.hints.length)]}`;
}

function getApproachHint(exercise: { skill: string; area: string }): string {
  const approaches: Record<string, string> = {
    "Streams": "Build the pipeline step by step: source -> filter -> transform -> collect.",
    "Concurrency": "Think about whether operations are sequential (thenCompose) or can run in parallel (allOf).",
    "Collections": "Choose the right collection type for the job — HashMap for key-value, TreeMap for sorted, Deque for stack/queue.",
    "SQL — DDL": "Build your CREATE TABLE statement with constraints, then verify with SELECT.",
    "SQL — DML": "Build the query incrementally — SELECT first, then add WHERE/JOIN/GROUP BY one at a time.",
    "NoSQL Patterns": "Simulate MongoDB operations using Java Streams and Maps. Think of documents as Map<String, Object>.",
    "Controllers": "Focus on the annotations — @RestController, @GetMapping, @PostMapping — and the method signatures.",
    "Services": "Services encapsulate business logic. Think about @Service, dependency injection, and @Transactional boundaries.",
    "Repository": "Spring Data JPA derives queries from method names. Think findBy + PropertyName.",
    "ORM": "JPA entities map Java classes to database tables. Focus on @Entity, @Id, and relationship annotations.",
    "Caching": "@Cacheable caches results, @CacheEvict clears cache, @CachePut updates cache.",
  };
  return approaches[exercise.skill] ?? "Break down the problem into smaller steps.";
}
