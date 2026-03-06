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
import { Badge } from "@/components/ui/badge";
import { Database, Layers, Zap, Clock, FileJson, BookOpen } from "lucide-react";
import type { Category } from "@shared/schema";
import { challenges } from "@shared/challenges";

const categories: { label: Category; icon: React.ComponentType<{ className?: string }>; color: string }[] = [
  { label: "SQL", icon: Database, color: "text-blue-500 dark:text-blue-400" },
  { label: "Java Streams", icon: Layers, color: "text-green-500 dark:text-green-400" },
  { label: "CompletableFuture", icon: Zap, color: "text-yellow-500 dark:text-yellow-400" },
  { label: "ExecutorService", icon: Clock, color: "text-orange-500 dark:text-orange-400" },
  { label: "NoSQL", icon: FileJson, color: "text-purple-500 dark:text-purple-400" },
];

const difficultyColors: Record<string, string> = {
  Easy: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  Hard: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function AppSidebar() {
  const [location] = useLocation();
  const currentChallengeId = new URLSearchParams(location.split("?")[1]).get("id") ?? 
    location.split("/challenge/")[1];

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <p className="font-semibold text-sm text-sidebar-foreground">InterviewPrep</p>
            <p className="text-xs text-muted-foreground">Coding Sandbox</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {categories.map((cat) => {
          const catChallenges = challenges.filter((c) => c.category === cat.label);
          return (
            <SidebarGroup key={cat.label}>
              <SidebarGroupLabel className="flex items-center gap-2">
                <cat.icon className={`w-3.5 h-3.5 ${cat.color}`} />
                <span>{cat.label}</span>
                <span className="ml-auto text-xs text-muted-foreground">{catChallenges.length}</span>
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {catChallenges.map((challenge) => {
                    const isActive = currentChallengeId === challenge.id;
                    return (
                      <SidebarMenuItem key={challenge.id}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          data-testid={`link-challenge-${challenge.id}`}
                        >
                          <Link href={`/challenge/${challenge.id}`}>
                            <div className="flex items-center gap-2 w-full min-w-0">
                              <span className="truncate text-sm flex-1 min-w-0">
                                {challenge.title}
                              </span>
                              <span className={`text-xs px-1.5 py-0.5 rounded-sm font-medium shrink-0 ${difficultyColors[challenge.difficulty]}`}>
                                {challenge.difficulty[0]}
                              </span>
                            </div>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>

      <SidebarFooter className="px-4 py-3 border-t border-sidebar-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{challenges.length} challenges</span>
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
