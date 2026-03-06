import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import pg from "pg";
import type { Express, RequestHandler } from "express";
import { storage } from "./storage";
import type { AuthUser } from "@shared/schema";

declare global {
  namespace Express {
    interface User extends AuthUser {}
  }
}

async function ensureSessionTable() {
  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "session" (
        "sid" varchar NOT NULL COLLATE "default",
        "sess" json NOT NULL,
        "expire" timestamp(6) NOT NULL,
        CONSTRAINT "session_pkey" PRIMARY KEY ("sid")
      );
      CREATE INDEX IF NOT EXISTS "IDX_session_expire" ON "session" ("expire");
    `);
  } finally {
    await pool.end();
  }
}

export function setupAuth(app: Express) {
  ensureSessionTable().catch(err => console.error("Failed to create session table:", err));

  const PgSession = connectPgSimple(session);

  const sessionMiddleware = session({
    store: new PgSession({
      conString: process.env.DATABASE_URL,
      tableName: "session",
    }),
    secret: process.env.SESSION_SECRET || "interview-prep-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "lax" : "lax",
    },
  });

  app.use(sessionMiddleware);
  app.use(passport.initialize());
  app.use(passport.session());

  passport.serializeUser((user: Express.User, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await storage.getUserById(id);
      if (!user) {
        done(null, false);
        return;
      }
      done(null, {
        id: user.id,
        githubId: user.githubId,
        username: user.username,
        displayName: user.displayName,
        avatarUrl: user.avatarUrl,
      });
    } catch (err) {
      done(err);
    }
  });

  const callbackBase = process.env.REPLIT_DOMAINS
    ? `https://${process.env.REPLIT_DOMAINS.split(",")[0]}`
    : process.env.REPL_SLUG
    ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co`
    : `http://localhost:${process.env.PORT || 5000}`;

  if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    passport.use(
      new GitHubStrategy(
        {
          clientID: process.env.GITHUB_CLIENT_ID,
          clientSecret: process.env.GITHUB_CLIENT_SECRET,
          callbackURL: `${callbackBase}/api/auth/github/callback`,
        },
        async (
          _accessToken: string,
          _refreshToken: string,
          profile: { id: string; username?: string; displayName?: string; photos?: { value: string }[] },
          done: (err: Error | null, user?: Express.User) => void
        ) => {
          try {
            const user = await storage.findOrCreateGithubUser(
              profile.id,
              profile.username || profile.displayName || "user",
              profile.displayName || null,
              profile.photos?.[0]?.value || null
            );
            done(null, {
              id: user.id,
              githubId: user.githubId,
              username: user.username,
              displayName: user.displayName,
              avatarUrl: user.avatarUrl,
            });
          } catch (err) {
            done(err as Error);
          }
        }
      )
    );
  }
}

export const requireAuth: RequestHandler = (req, res, next) => {
  if (req.isAuthenticated()) {
    next();
  } else {
    res.status(401).json({ error: "Not authenticated" });
  }
};
