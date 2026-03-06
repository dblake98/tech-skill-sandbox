import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Coffee,
  Database,
  Leaf,
  ArrowRight,
  Shuffle,
  BookOpen,
  CheckCircle,
} from "lucide-react";
import { exercises, getRandomExercise, areas, skillsByArea } from "@shared/exercises";
import type { Area } from "@shared/schema";
import { useProgress } from "@/hooks/use-auth";

const AREA_META: Record<Area, {
  icon: typeof Coffee;
  color: string;
  bgColor: string;
  description: string;
}> = {
  "Core Java": {
    icon: Coffee,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
    description: "Streams, concurrency, collections — the building blocks",
  },
  "Databases": {
    icon: Database,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    description: "SQL queries, DDL, and NoSQL document patterns",
  },
  "Spring & Spring Boot": {
    icon: Leaf,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-900/30",
    description: "Controllers, services, JPA, ORM, caching",
  },
};

export default function Home() {
  const [, navigate] = useLocation();
  const { completedChallenges, isComplete } = useProgress();

  const handleRandom = () => {
    const e = getRandomExercise();
    navigate(`/exercise/${e.id}`);
  };

  return (
    <div className="h-full overflow-auto bg-background">
      <div className="border-b border-border bg-card/40 px-8 py-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Skill Workbench</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-3" data-testid="text-hero-title">
            Practice at Your Own Pace
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed mb-6 max-w-2xl" data-testid="text-hero-description">
            Explore Java, SQL, Spring, and more in a hands-on coding sandbox.
            Pick any exercise, write real code, and get instant feedback.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <Button onClick={handleRandom} size="lg" data-testid="button-start-random">
              <Shuffle className="w-4 h-4 mr-2" />
              Random Exercise
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const first = exercises[0];
                if (first) navigate(`/exercise/${first.id}`);
              }}
              data-testid="button-start-first"
            >
              Browse Exercises
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="flex items-center gap-4 mt-6 text-sm text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500" />{exercises.length} exercises</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500" />Real code execution</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500" />3 skill areas</span>
          </div>
        </div>
      </div>

      <div className="px-8 py-8">
        <h2 className="text-lg font-semibold text-foreground mb-5" data-testid="text-areas-heading">Explore by Area</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {areas.map((area) => {
            const meta = AREA_META[area];
            const skills = skillsByArea[area];
            const areaExercises = exercises.filter((e) => e.area === area);
            const firstExercise = areaExercises[0];
            const areaCompletedCount = areaExercises.filter((e) => isComplete(e.id)).length;

            return (
              <Card
                key={area}
                className="cursor-pointer hover-elevate transition-all"
                onClick={() => firstExercise && navigate(`/exercise/${firstExercise.id}`)}
                data-testid={`card-area-${area.replace(/\s+/g, "-")}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className={`w-10 h-10 rounded-lg ${meta.bgColor} flex items-center justify-center shrink-0`}>
                      <meta.icon className={`w-5 h-5 ${meta.color}`} />
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground mt-1" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-base" data-testid={`text-area-name-${area.replace(/\s+/g, "-")}`}>{area}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{meta.description}</p>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  {areaCompletedCount > 0 && (
                    <p className="text-xs text-muted-foreground mb-3">{areaCompletedCount} practiced</p>
                  )}
                  <div className="space-y-1.5">
                    {skills.map((skill) => {
                      const skillExercises = exercises.filter((e) => e.area === area && e.skill === skill);
                      const skillCompleted = skillExercises.filter((e) => isComplete(e.id)).length;
                      return (
                        <div
                          key={skill}
                          className="flex items-center justify-between text-sm"
                          data-testid={`text-skill-${skill.replace(/\s+/g, "-")}`}
                        >
                          <span className="text-foreground/80">{skill}</span>
                          <span className="text-xs text-muted-foreground">
                            {skillCompleted > 0 ? `${skillCompleted}/` : ""}{skillExercises.length}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 pt-3 border-t border-border">
                    <span className="text-xs text-muted-foreground">{areaExercises.length} exercises</span>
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
