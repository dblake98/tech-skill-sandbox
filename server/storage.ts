import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { users, challengeProgress, type User, type InsertUser, type ChallengeProgress, type InsertProgress } from "@shared/schema";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export interface IStorage {
  findOrCreateGithubUser(githubId: string, username: string, displayName: string | null, avatarUrl: string | null): Promise<User>;
  getUserById(id: number): Promise<User | undefined>;
  getProgressByUserId(userId: number): Promise<ChallengeProgress[]>;
  markChallengeComplete(userId: number, challengeId: string): Promise<ChallengeProgress>;
  isChallengeComplete(userId: number, challengeId: string): Promise<boolean>;
}

class DatabaseStorage implements IStorage {
  async findOrCreateGithubUser(
    githubId: string,
    username: string,
    displayName: string | null,
    avatarUrl: string | null
  ): Promise<User> {
    const existing = await db.select().from(users).where(eq(users.githubId, githubId)).limit(1);
    if (existing.length > 0) {
      await db.update(users)
        .set({ username, displayName, avatarUrl })
        .where(eq(users.githubId, githubId));
      const updated = await db.select().from(users).where(eq(users.githubId, githubId)).limit(1);
      return updated[0];
    }

    const inserted = await db.insert(users).values({ githubId, username, displayName, avatarUrl }).returning();
    return inserted[0];
  }

  async getUserById(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getProgressByUserId(userId: number): Promise<ChallengeProgress[]> {
    return db.select().from(challengeProgress).where(eq(challengeProgress.userId, userId));
  }

  async markChallengeComplete(userId: number, challengeId: string): Promise<ChallengeProgress> {
    const existing = await db.select().from(challengeProgress)
      .where(and(eq(challengeProgress.userId, userId), eq(challengeProgress.challengeId, challengeId)))
      .limit(1);

    if (existing.length > 0) {
      return existing[0];
    }

    const inserted = await db.insert(challengeProgress)
      .values({ userId, challengeId })
      .returning();
    return inserted[0];
  }

  async isChallengeComplete(userId: number, challengeId: string): Promise<boolean> {
    const result = await db.select().from(challengeProgress)
      .where(and(eq(challengeProgress.userId, userId), eq(challengeProgress.challengeId, challengeId)))
      .limit(1);
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
