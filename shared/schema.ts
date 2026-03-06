import { z } from "zod";

export type Difficulty = "Easy" | "Medium" | "Hard";
export type Category = "SQL" | "Java Streams" | "CompletableFuture" | "ExecutorService" | "NoSQL";

export interface TestCase {
  description: string;
  input?: string;
  expectedOutput?: string;
  validator?: string;
}

export interface Challenge {
  id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  description: string;
  starterCode: string;
  solutionCode: string;
  hints: string[];
  testSetupSql?: string;
  noSqlSetup?: string;
  tags: string[];
  timeEstimate: string;
}

export interface ExecuteRequest {
  code: string;
  challengeId: string;
  language: Category;
}

export interface ExecuteResult {
  output: string;
  success: boolean;
  passed: boolean;
  error?: string;
  executionTime?: number;
}

export interface HintRequest {
  code: string;
  challengeId: string;
  language: Category;
}

export interface HintResult {
  feedback: string;
  hints: string[];
  solutionApproach?: string;
}

const users = z.object({
  id: z.string(),
  username: z.string(),
  password: z.string(),
});

export type User = z.infer<typeof users>;
export type InsertUser = Omit<User, "id">;
export const insertUserSchema = users.omit({ id: true });
