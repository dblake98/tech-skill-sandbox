import type { Express } from "express";
import { createServer, type Server } from "http";
import { challenges, getChallengeById } from "@shared/challenges";
import { executeSql } from "./executor/sqlExecutor";
import { executeJava } from "./executor/javaExecutor";
import { executeNoSql } from "./executor/nosqlExecutor";
import type { ExecuteRequest, HintRequest, Category } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/challenges", (_req, res) => {
    res.json(challenges);
  });

  app.get("/api/challenges/:id", (req, res) => {
    const challenge = getChallengeById(req.params.id);
    if (!challenge) {
      res.status(404).json({ error: "Challenge not found" });
      return;
    }
    res.json(challenge);
  });

  app.post("/api/execute", async (req, res) => {
    const { code, challengeId, language } = req.body as ExecuteRequest;

    if (!code || !challengeId || !language) {
      res.status(400).json({ error: "Missing required fields: code, challengeId, language" });
      return;
    }

    const challenge = getChallengeById(challengeId);
    if (!challenge) {
      res.status(404).json({ error: "Challenge not found" });
      return;
    }

    try {
      let result;
      const cat = language as Category;

      if (cat === "SQL") {
        result = executeSql(code, challenge);
      } else if (
        cat === "Java Streams" ||
        cat === "CompletableFuture" ||
        cat === "ExecutorService"
      ) {
        result = await executeJava(code, challenge);
      } else if (cat === "NoSQL") {
        result = executeNoSql(code, challenge);
      } else {
        res.status(400).json({ error: `Unsupported language: ${language}` });
        return;
      }

      res.json(result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      res.status(500).json({ error: msg, output: `Server Error: ${msg}`, success: false, passed: false });
    }
  });

  app.post("/api/hint", (req, res) => {
    const { code, challengeId } = req.body as HintRequest;

    const challenge = getChallengeById(challengeId);
    if (!challenge) {
      res.status(404).json({ error: "Challenge not found" });
      return;
    }

    const userCodeLength = code?.trim().length ?? 0;
    const isBlank = userCodeLength < 10 || code === challenge.starterCode.trim();

    let feedback = "";
    if (isBlank) {
      feedback = `Start with the basic structure. ${challenge.hints[0]}`;
    } else {
      feedback = analyzeCode(code, challenge);
    }

    res.json({
      feedback,
      hints: challenge.hints,
      solutionApproach: getApproachHint(challenge),
    });
  });

  return httpServer;
}

function analyzeCode(code: string, challenge: { id: string; hints: string[]; category: string }): string {
  const c = challenge;

  if (c.category === "SQL") {
    if (!code.toUpperCase().includes("SELECT")) return "Your query needs a SELECT statement. " + c.hints[0];
    if (c.id === "sql-001" && !code.toUpperCase().includes("WHERE")) return "You need a WHERE clause to filter by department. " + c.hints[0];
    if (c.id === "sql-002" && !code.toUpperCase().includes("JOIN")) return "This challenge requires a JOIN to combine the two tables. " + c.hints[0];
    if (c.id === "sql-003" && !code.toUpperCase().includes("GROUP BY")) return "Use GROUP BY to aggregate results by department. " + c.hints[1];
    if (c.id === "sql-003" && !code.toUpperCase().includes("HAVING")) return "After GROUP BY, use HAVING to filter groups with more than 2 employees. " + c.hints[1];
    if (c.id === "sql-004" && !code.toUpperCase().includes("OVER")) return "Window functions require the OVER() clause with PARTITION BY. " + c.hints[0];
    if (c.id === "sql-005" && !code.toUpperCase().includes("WITH")) return "Use a CTE (WITH clause) to compute ranks first, then filter. " + c.hints[0];
  }

  if (c.category === "Java Streams") {
    if (!code.includes(".stream()")) return "Start with list.stream() to create a stream pipeline. " + c.hints[0];
    if (c.id === "streams-001" && !code.includes(".filter(")) return "After stream(), add .filter(n -> n % 2 == 0) to keep even numbers only. " + c.hints[0];
    if (c.id === "streams-001" && !code.includes(".map(")) return "After filtering, use .map(n -> n * n) to square each number. " + c.hints[1];
    if (c.id === "streams-002" && !code.includes("groupingBy")) return "Use Collectors.groupingBy() with a classifier function like w -> w.charAt(0). " + c.hints[0];
    if (c.id === "streams-003" && !code.includes("flatMap")) return "Use flatMap(s -> Arrays.stream(s.split(\" \"))) to split sentences into words. " + c.hints[0];
  }

  if (c.category === "CompletableFuture") {
    if (!code.includes("CompletableFuture")) return "You need to use CompletableFuture for async execution. " + c.hints[0];
    if (c.id === "cf-001" && !code.includes("supplyAsync")) return "Use CompletableFuture.supplyAsync(() -> ...) to start the async computation. " + c.hints[0];
    if (c.id === "cf-002" && code.includes("thenApply") && !code.includes("thenCompose")) return "When your function returns a CompletableFuture, use thenCompose() not thenApply(). " + c.hints[1];
    if (c.id === "cf-003" && !code.includes("allOf")) return "Use CompletableFuture.allOf(f1, f2, f3) to wait for all futures simultaneously. " + c.hints[0];
    if (c.id === "cf-004" && !code.includes("exceptionally")) return "Use .exceptionally(ex -> fallbackValue) to handle errors in the pipeline. " + c.hints[0];
  }

  if (c.category === "ExecutorService") {
    if (!code.includes("ExecutorService") && !code.includes("executor")) return "Create an ExecutorService using Executors.newFixedThreadPool(n). " + c.hints[0];
    if (c.id === "es-001" && !code.includes("submit")) return "Use executor.submit(callable) to submit tasks and get Future<T> results. " + c.hints[1];
    if (c.id === "es-002" && !code.includes("invokeAll")) return "Use executor.invokeAll(taskList) to execute all Callables simultaneously. " + c.hints[0];
  }

  if (c.category === "NoSQL") {
    if (c.id === "nosql-001" && !code.includes("$gt")) return "Use MongoDB's $gt operator: { age: { $gt: 25 } }. " + c.hints[0];
    if (c.id === "nosql-002" && !code.includes("aggregate")) return "Use db.orders.aggregate([...pipeline stages...]) for this challenge. " + c.hints[0];
    if (c.id === "nosql-002" && !code.includes("$group")) return "Add a $group stage: { $group: { _id: '$category', revenue: { $sum: '$total' } } }. " + c.hints[1];
    if (c.id === "nosql-003" && !code.includes("$push")) return "To add to an array, use the $push operator inside the update document. " + c.hints[1];
    if (c.id === "nosql-004" && !code.includes("$elemMatch")) return "Use $elemMatch to ensure multiple conditions apply to the same array element. " + c.hints[0];
    if (c.id === "nosql-005" && !code.includes("$lookup")) return "Use the $lookup stage to join two collections: { $lookup: { from, localField, foreignField, as } }. " + c.hints[0];
  }

  return `You're on the right track! ${c.hints[Math.floor(Math.random() * c.hints.length)]}`;
}

function getApproachHint(challenge: { category: string; id: string }): string {
  const approaches: Record<string, string> = {
    "SQL": "Build the query incrementally — SELECT first, then add WHERE/JOIN/GROUP BY/HAVING one at a time.",
    "Java Streams": "Build the pipeline step by step: source → filter → transform → collect. Each operation is chained.",
    "CompletableFuture": "Think about whether operations are sequential (thenCompose) or transformations (thenApply).",
    "ExecutorService": "Always shutdown() the executor when done. Use Future.get() to retrieve results.",
    "NoSQL": "MongoDB queries use JSON-like syntax. Operators are always prefixed with $.",
  };
  return approaches[challenge.category] ?? "Break down the problem into smaller steps.";
}
