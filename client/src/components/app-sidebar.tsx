import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Coffee, Database, Leaf, BookOpen, CheckCircle2, ChevronDown } from "lucide-react";
import type { Area, Skill } from "@shared/schema";
import { exercises, areas, skillsByArea } from "@shared/exercises";
import { useProgress } from "@/hooks/use-auth";

const areaConfig: Record<Area, { icon: typeof Coffee; color: string }> = {
  "Core Java": { icon: Coffee, color: "text-orange-500 dark:text-orange-400" },
  "Databases": { icon: Database, color: "text-blue-500 dark:text-blue-400" },
  "Spring & Spring Boot": { icon: Leaf, color: "text-green-500 dark:text-green-400" },
};

const difficultyColors: Record<string, string> = {
  Easy: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  Hard: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function AppSidebar() {
  const [location] = useLocation();
  const currentExerciseId = location.split("/exercise/")[1] || location.split("/challenge/")[1];
  const { completedChallenges, isComplete } = useProgress();

  const activeExercise = currentExerciseId
    ? exercises.find((e) => e.id === currentExerciseId)
    : undefined;

  const [openAreas, setOpenAreas] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    areas.forEach((a) => {
      initial[a] = a === activeExercise?.area || !activeExercise;
    });
    return initial;
  });

  const [openSkills, setOpenSkills] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    areas.forEach((area) => {
      skillsByArea[area].forEach((skill) => {
        initial[`${area}:${skill}`] = skill === activeExercise?.skill;
      });
    });
    return initial;
  });

  const toggleArea = (area: string) => {
    setOpenAreas((prev) => ({ ...prev, [area]: !prev[area] }));
  };

  const toggleSkill = (key: string) => {
    setOpenSkills((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-4 border-b border-sidebar-border">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <p className="font-semibold text-sm text-sidebar-foreground">DevPractice</p>
              <p className="text-xs text-muted-foreground">Skill Workbench</p>
            </div>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {areas.map((area) => {
          const config = areaConfig[area];
          const areaExercises = exercises.filter((e) => e.area === area);
          const areaCompletedCount = areaExercises.filter((e) => isComplete(e.id)).length;
          const isAreaOpen = openAreas[area] ?? false;
          const skills = skillsByArea[area];

          return (
            <SidebarGroup key={area} className="py-0">
              <Collapsible open={isAreaOpen} onOpenChange={() => toggleArea(area)}>
                <CollapsibleTrigger asChild>
                  <SidebarGroupLabel
                    className="flex items-center gap-2 cursor-pointer hover:bg-sidebar-accent rounded-md transition-colors w-full h-9"
                    data-testid={`toggle-area-${area.replace(/\s+/g, "-")}`}
                  >
                    <config.icon className={`w-3.5 h-3.5 ${config.color}`} />
                    <span className="flex-1 text-left font-medium">{area}</span>
                    {areaCompletedCount > 0 && (
                      <span className="text-xs text-muted-foreground">{areaCompletedCount} done</span>
                    )}
                    <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${isAreaOpen ? "" : "-rotate-90"}`} />
                  </SidebarGroupLabel>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarGroupContent className="pl-2">
                    {skills.map((skill) => {
                      const skillKey = `${area}:${skill}`;
                      const skillExercises = exercises.filter((e) => e.area === area && e.skill === skill);
                      const skillCompletedCount = skillExercises.filter((e) => isComplete(e.id)).length;
                      const isSkillOpen = openSkills[skillKey] ?? false;

                      return (
                        <Collapsible key={skillKey} open={isSkillOpen} onOpenChange={() => toggleSkill(skillKey)}>
                          <CollapsibleTrigger asChild>
                            <div
                              className="flex items-center gap-2 px-2 py-1.5 cursor-pointer hover:bg-sidebar-accent rounded-md transition-colors text-sm"
                              data-testid={`toggle-skill-${skill.replace(/\s+/g, "-")}`}
                            >
                              <span className="flex-1 text-muted-foreground font-medium text-xs">{skill}</span>
                              <span className="text-xs text-muted-foreground/60">
                                {skillCompletedCount > 0 ? `${skillCompletedCount}/` : ""}{skillExercises.length}
                              </span>
                              <ChevronDown className={`w-3 h-3 text-muted-foreground/50 transition-transform duration-200 ${isSkillOpen ? "" : "-rotate-90"}`} />
                            </div>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <SidebarMenu className="pl-1">
                              {skillExercises.map((exercise) => {
                                const isActive = currentExerciseId === exercise.id;
                                const completed = isComplete(exercise.id);
                                return (
                                  <SidebarMenuItem key={exercise.id}>
                                    <SidebarMenuButton
                                      asChild
                                      isActive={isActive}
                                      data-testid={`link-exercise-${exercise.id}`}
                                    >
                                      <Link href={`/exercise/${exercise.id}`}>
                                        <div className="flex items-center gap-2 w-full min-w-0">
                                          {completed ? (
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                                          ) : (
                                            <div className="w-3.5 h-3.5 rounded-full border border-muted-foreground/30 shrink-0" />
                                          )}
                                          <span className={`truncate text-sm flex-1 min-w-0 ${completed ? "text-muted-foreground" : ""}`}>
                                            {exercise.title}
                                          </span>
                                          <span className={`text-xs px-1.5 py-0.5 rounded-sm font-medium shrink-0 ${difficultyColors[exercise.difficulty]}`}>
                                            {exercise.difficulty[0]}
                                          </span>
                                        </div>
                                      </Link>
                                    </SidebarMenuButton>
                                  </SidebarMenuItem>
                                );
                              })}
                            </SidebarMenu>
                          </CollapsibleContent>
                        </Collapsible>
                      );
                    })}
                  </SidebarGroupContent>
                </CollapsibleContent>
              </Collapsible>
            </SidebarGroup>
          );
        })}
      </SidebarContent>

      <SidebarFooter className="px-4 py-3 border-t border-sidebar-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {completedChallenges.length > 0
              ? `${completedChallenges.length} practiced`
              : `${exercises.length} exercises`
            }
          </span>
          <div className="flex gap-1 flex-wrap">
            {["Easy", "Medium", "Hard"].map((d) => (
              <span key={d} className={`px-1.5 py-0.5 rounded-sm ${difficultyColors[d]}`}>{d}</span>
            ))}
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
