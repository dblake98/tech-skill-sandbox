import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Sandbox from "@/pages/sandbox";
import { resolveExerciseId } from "@shared/exercises";

const sidebarStyle = {
  "--sidebar-width": "19rem",
  "--sidebar-width-icon": "3rem",
};

function RedirectToExercise() {
  const id = window.location.pathname.split("/challenge/")[1];
  if (id) {
    const resolvedId = resolveExerciseId(id);
    window.location.replace(`/exercise/${resolvedId}`);
  }
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/exercise/:id" component={Sandbox} />
      <Route path="/challenge/:id" component={RedirectToExercise} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={sidebarStyle as React.CSSProperties}>
          <div className="flex h-screen w-full overflow-hidden">
            <AppSidebar />
            <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
              <header className="flex items-center gap-2 px-3 py-2 border-b border-border bg-card/50 shrink-0">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
                <div className="flex-1" />
                <UserMenu />
                <ThemeToggle />
              </header>
              <main className="flex-1 overflow-hidden flex flex-col">
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
