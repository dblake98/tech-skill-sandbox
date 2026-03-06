import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  githubId: text("github_id").notNull().unique(),
  username: text("username").notNull(),
  displayName: text("display_name"),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const challengeProgress = pgTable("challenge_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  challengeId: text("challenge_id").notNull(),
  completedAt: timestamp("completed_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertProgressSchema = createInsertSchema(challengeProgress).omit({ id: true, completedAt: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type ChallengeProgress = typeof challengeProgress.$inferSelect;
export type InsertProgress = z.infer<typeof insertProgressSchema>;

export type Difficulty = "Easy" | "Medium" | "Hard";

export type Area = "Core Java" | "Databases" | "Spring & Spring Boot";

export type Skill =
  | "Streams"
  | "Concurrency"
  | "Collections"
  | "SQL — DDL"
  | "SQL — DML"
  | "NoSQL Patterns"
  | "Controllers"
  | "Services"
  | "Repository"
  | "ORM"
  | "Caching";

export type ExecutionType = "sql" | "java";

export interface Exercise {
  id: string;
  title: string;
  area: Area;
  skill: Skill;
  difficulty: Difficulty;
  description: string;
  starterCode: string;
  solutionCode: string;
  hints: string[];
  concepts: string[];
  timeEstimate: string;
  testSetupSql?: string;
  executionType: ExecutionType;
}

export interface ExecuteRequest {
  code: string;
  challengeId: string;
  executionType?: ExecutionType;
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
  executionType?: ExecutionType;
}

export interface HintResult {
  feedback: string;
  hints: string[];
  solutionApproach?: string;
}

export interface AuthUser {
  id: number;
  githubId: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
}
