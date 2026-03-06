import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { AuthUser } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface AuthResponse {
  user: AuthUser | null;
}

export function useAuth() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<AuthResponse>({
    queryKey: ["/api/auth/me"],
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/auth/logout");
    },
    onSuccess: () => {
      queryClient.setQueryData(["/api/auth/me"], { user: null });
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
    },
  });

  return {
    user: data?.user ?? null,
    isLoading,
    isAuthenticated: !!data?.user,
    logout: () => logoutMutation.mutate(),
    isLoggingOut: logoutMutation.isPending,
  };
}

export function useProgress() {
  const { isAuthenticated } = useAuth();

  const { data, isLoading } = useQuery<{ completedChallenges: string[] }>({
    queryKey: ["/api/progress"],
    enabled: isAuthenticated,
  });

  return {
    completedChallenges: data?.completedChallenges ?? [],
    isLoading,
    isComplete: (challengeId: string) => data?.completedChallenges?.includes(challengeId) ?? false,
  };
}
