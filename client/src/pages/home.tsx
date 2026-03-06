import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Database,
  Layers,
  Zap,
  Clock,
  FileJson,
  ArrowRight,
  Shuffle,
  BookOpen,
  CheckCircle,
  CheckCircle2,
} from "lucide-react";
import { challenges, getRandomChallenge } from "@shared/challenges";
import type { Category } from "@shared/schema";
import { useProgress } from "@/hooks/use-auth";

const CATEGORY_META: Record<Category, {
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  description: string;
}> = {
  SQL: {
    icon: Database,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    description: "JOINs, aggregations, window functions, CTEs",
  },
  "Java Streams": {
    icon: Layers,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-900/30",
    description: "filter, map, flatMap, collect, groupingBy",
  },
  CompletableFuture: {
    icon: Zap,
    color: "text-yellow-600 dark:text-yellow-400",
    bgColor: "bg-yellow-100 dark:bg-yellow-900/30",
    description: "supplyAsync, thenApply, thenCompose, allOf",
  },
  ExecutorService: {
    icon: Clock,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
    description: "thread pools, Futures, scheduled tasks",
  },
  NoSQL: {
    icon: FileJson,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
    description: "queries, aggregation pipelines, $lookup",
  },
};

const DIFFICULTY_STYLES: Record<string, string> = {
  Easy: "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
  Medium: "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800",
  Hard: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800",
};

const categories: Category[] = ["SQL", "Java Streams", "CompletableFuture", "ExecutorService", "NoSQL"];

export default function Home() {
  const [, navigate] = useLocation();
  const { completedChallenges, isComplete } = useProgress();

  const handleRandom = () => {
    const c = getRandomChallenge();
    navigate(`/challenge/${c.id}`);
  };

  return (
    <div className="h-full overflow-auto bg-background">
      {/* Hero Section */}
      <div className="border-b border-border bg-card/40 px-8 py-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Technical Interview Prep</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-3">
            Master the Coding Interview
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed mb-6 max-w-2xl">
            Practice SQL queries, Java Streams, CompletableFuture, ExecutorService, and NoSQL patterns
            in a web-based IDE. Run code, get instant feedback, and learn from detailed hints.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <Button onClick={handleRandom} size="lg" data-testid="button-start-random">
              <Shuffle className="w-4 h-4 mr-2" />
              Random Challenge
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate("/challenge/sql-001")}
              data-testid="button-start-sql"
            >
              Start with SQL
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="flex items-center gap-4 mt-6 text-sm text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500" />{challenges.length} challenges</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500" />Real code execution</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500" />Smart hints</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500" />5 topic areas</span>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="px-8 py-8">
        <h2 className="text-lg font-semibold text-foreground mb-5">Browse by Topic</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const meta = CATEGORY_META[cat];
            const catChallenges = challenges.filter((c) => c.category === cat);
            const easyCount = catChallenges.filter((c) => c.difficulty === "Easy").length;
            const medCount = catChallenges.filter((c) => c.difficulty === "Medium").length;
            const hardCount = catChallenges.filter((c) => c.difficulty === "Hard").length;
            const firstChallenge = catChallenges[0];

            const catCompletedCount = catChallenges.filter((c) => isComplete(c.id)).length;
            const progressPct = catChallenges.length > 0 ? (catCompletedCount / catChallenges.length) * 100 : 0;

            return (
              <Card
                key={cat}
                className="cursor-pointer hover-elevate transition-all"
                onClick={() => navigate(`/challenge/${firstChallenge.id}`)}
                data-testid={`card-category-${cat.replace(/\s+/g, "-")}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className={`w-10 h-10 rounded-lg ${meta.bgColor} flex items-center justify-center shrink-0`}>
                      <meta.icon className={`w-5 h-5 ${meta.color}`} />
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground mt-1" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-base">{cat}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{meta.description}</p>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  {catCompletedCount > 0 && (
                    <div className="mb-3 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">{catCompletedCount}/{catChallenges.length} completed</span>
                        <span className="text-muted-foreground font-medium">{Math.round(progressPct)}%</span>
                      </div>
                      <Progress value={progressPct} className="h-1.5" />
                    </div>
                  )}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs text-muted-foreground">{catChallenges.length} challenges</span>
                    <div className="flex items-center gap-1.5">
                      {easyCount > 0 && (
                        <Badge variant="outline" className={`text-xs ${DIFFICULTY_STYLES.Easy}`}>
                          {easyCount} Easy
                        </Badge>
                      )}
                      {medCount > 0 && (
                        <Badge variant="outline" className={`text-xs ${DIFFICULTY_STYLES.Medium}`}>
                          {medCount} Med
                        </Badge>
                      )}
                      {hardCount > 0 && (
                        <Badge variant="outline" className={`text-xs ${DIFFICULTY_STYLES.Hard}`}>
                          {hardCount} Hard
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1">
                    {catChallenges.slice(0, 3).map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center gap-2 text-xs text-muted-foreground py-0.5"
                      >
                        {isComplete(c.id) ? (
                          <CheckCircle2 className="w-3 h-3 text-green-500 shrink-0" />
                        ) : (
                          <div className="w-3 h-3 rounded-full border border-muted-foreground/30 shrink-0" />
                        )}
                        <span className={`truncate ${isComplete(c.id) ? "line-through text-muted-foreground/60" : ""}`}>{c.title}</span>
                        <span className={`shrink-0 px-1 py-0.5 rounded-sm ml-auto ${DIFFICULTY_STYLES[c.difficulty]}`}>
                          {c.difficulty[0]}
                        </span>
                      </div>
                    ))}
                    {catChallenges.length > 3 && (
                      <div className="text-xs text-muted-foreground pl-3">
                        +{catChallenges.length - 3} more
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
