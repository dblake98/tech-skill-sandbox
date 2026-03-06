import { useState, useCallback, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Editor from "@monaco-editor/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Play,
  Shuffle,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
  Terminal,
  BookOpen,
  Code2,
} from "lucide-react";
import type { Challenge, ExecuteResult, HintResult } from "@shared/schema";
import { challenges, getRandomChallenge } from "@shared/challenges";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useProgress } from "@/hooks/use-auth";

const DIFFICULTY_STYLES: Record<string, string> = {
  Easy: "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
  Medium: "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800",
  Hard: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800",
};

const CATEGORY_LANGUAGE: Record<string, string> = {
  SQL: "sql",
  "Java Streams": "java",
  CompletableFuture: "java",
  ExecutorService: "java",
  NoSQL: "javascript",
};

const CATEGORY_COLORS: Record<string, string> = {
  SQL: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800",
  "Java Streams": "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
  CompletableFuture: "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800",
  ExecutorService: "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800",
  NoSQL: "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800",
};

export default function Sandbox() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { isComplete } = useProgress();

  const { data: challenge } = useQuery<Challenge>({
    queryKey: ["/api/challenges", params.id],
    queryFn: async () => {
      const res = await fetch(`/api/challenges/${params.id}`);
      if (!res.ok) throw new Error("Challenge not found");
      return res.json();
    },
    enabled: !!params.id,
  });

  const [code, setCode] = useState("");
  const [output, setOutput] = useState<ExecuteResult | null>(null);
  const [hint, setHint] = useState<HintResult | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [activeOutputTab, setActiveOutputTab] = useState("output");
  const [editorTheme, setEditorTheme] = useState("vs-dark");

  useEffect(() => {
    const checkTheme = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setEditorTheme(isDark ? "vs-dark" : "light");
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (challenge) {
      setCode(challenge.starterCode);
      setOutput(null);
      setHint(null);
      setShowSolution(false);
      setActiveOutputTab("output");
    }
  }, [challenge]);

  const executeMutation = useMutation({
    mutationFn: async () => {
      if (!challenge) throw new Error("No challenge loaded");
      const res = await apiRequest("POST", "/api/execute", {
        code,
        challengeId: challenge.id,
        language: challenge.category,
      });
      return res.json() as Promise<ExecuteResult>;
    },
    onSuccess: (result) => {
      setOutput(result);
      setActiveOutputTab("output");
      if (result.passed) {
        queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
        toast({
          title: "Correct!",
          description: "Your solution passed all test cases.",
        });
      }
    },
    onError: (err) => {
      toast({
        title: "Execution failed",
        description: String(err),
        variant: "destructive",
      });
    },
  });

  const hintMutation = useMutation({
    mutationFn: async () => {
      if (!challenge) throw new Error("No challenge loaded");
      const res = await apiRequest("POST", "/api/hint", {
        code,
        challengeId: challenge.id,
        language: challenge.category,
      });
      return res.json() as Promise<HintResult>;
    },
    onSuccess: (result) => {
      setHint(result);
      setActiveOutputTab("hints");
    },
  });

  const handleShuffle = useCallback(() => {
    if (!challenge) return;
    const next = getRandomChallenge(challenge.category, challenge.id);
    if (next) navigate(`/challenge/${next.id}`);
  }, [challenge, navigate]);

  const handleReset = useCallback(() => {
    if (challenge) {
      setCode(challenge.starterCode);
      setOutput(null);
      setHint(null);
    }
  }, [challenge]);

  const handleRandomAll = useCallback(() => {
    const next = getRandomChallenge();
    if (next) navigate(`/challenge/${next.id}`);
  }, [navigate]);

  if (!challenge) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto">
            <BookOpen className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">Select a Challenge</h2>
          <p className="text-muted-foreground max-w-sm">
            Choose a challenge from the sidebar, or jump into a random one.
          </p>
          <Button onClick={handleRandomAll} data-testid="button-random-all">
            <Shuffle className="w-4 h-4 mr-2" />
            Random Challenge
          </Button>
        </div>
      </div>
    );
  }

  const editorLanguage = CATEGORY_LANGUAGE[challenge.category] || "javascript";

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border bg-card/50 shrink-0">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <h1 className="font-semibold text-sm text-foreground truncate">{challenge.title}</h1>
          <Badge
            variant="outline"
            className={`text-xs shrink-0 ${DIFFICULTY_STYLES[challenge.difficulty]}`}
            data-testid="badge-difficulty"
          >
            {challenge.difficulty}
          </Badge>
          <Badge
            variant="outline"
            className={`text-xs shrink-0 ${CATEGORY_COLORS[challenge.category]}`}
            data-testid="badge-category"
          >
            {challenge.category}
          </Badge>
          {isComplete(challenge.id) && (
            <Badge
              variant="outline"
              className="text-xs shrink-0 bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800 gap-1"
              data-testid="badge-completed"
            >
              <CheckCircle2 className="w-3 h-3" />
              Done
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{challenge.timeEstimate}</span>
          </div>
          <Separator orientation="vertical" className="h-4" />
          <Button
            size="sm"
            variant="ghost"
            onClick={handleReset}
            data-testid="button-reset"
            className="text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
            Reset
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleShuffle}
            data-testid="button-shuffle"
            className="text-xs"
          >
            <Shuffle className="w-3.5 h-3.5 mr-1.5" />
            Shuffle
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left Panel - Challenge Description */}
        <div className="w-[42%] min-w-[300px] border-r border-border flex flex-col">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-card/30 shrink-0">
            <BookOpen className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Description</span>
            <div className="ml-auto flex gap-1 flex-wrap">
              {challenge.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-1.5 py-0.5 rounded-sm bg-muted text-muted-foreground"
                  data-testid={`tag-${tag}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="px-5 py-4">
              <div className="prose prose-sm dark:prose-invert max-w-none
                prose-headings:font-semibold prose-headings:text-foreground
                prose-p:text-foreground/85 prose-p:leading-relaxed
                prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md
                prose-code:text-foreground prose-code:font-mono prose-code:text-xs
                prose-pre:bg-muted prose-pre:border prose-pre:border-border
                prose-strong:text-foreground prose-li:text-foreground/85">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {challenge.description}
                </ReactMarkdown>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Right Panel - Editor + Output */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Editor Header */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-card/30 shrink-0">
            <Code2 className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Editor</span>
            <Badge variant="outline" className="text-xs ml-1">
              {editorLanguage.toUpperCase()}
            </Badge>

            <div className="ml-auto flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowSolution(!showSolution)}
                data-testid="button-toggle-solution"
                className="text-xs"
              >
                {showSolution ? (
                  <><EyeOff className="w-3.5 h-3.5 mr-1.5" />Hide Solution</>
                ) : (
                  <><Eye className="w-3.5 h-3.5 mr-1.5" />Solution</>
                )}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => hintMutation.mutate()}
                disabled={hintMutation.isPending}
                data-testid="button-hint"
                className="text-xs"
              >
                <Lightbulb className="w-3.5 h-3.5 mr-1.5" />
                {hintMutation.isPending ? "Getting hint..." : "Get Hint"}
              </Button>
              <Button
                size="sm"
                onClick={() => executeMutation.mutate()}
                disabled={executeMutation.isPending}
                data-testid="button-run"
              >
                <Play className="w-3.5 h-3.5 mr-1.5" />
                {executeMutation.isPending ? "Running..." : "Run Code"}
              </Button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 min-h-0 relative" style={{ minHeight: "280px", maxHeight: "65%" }}>
            <Editor
              language={editorLanguage}
              value={showSolution ? challenge.solutionCode : code}
              onChange={(val) => {
                if (!showSolution) setCode(val ?? "");
              }}
              theme={editorTheme}
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                fontFamily: "JetBrains Mono, Fira Code, Menlo, monospace",
                lineNumbers: "on",
                scrollBeyondLastLine: false,
                tabSize: 4,
                insertSpaces: true,
                wordWrap: "on",
                padding: { top: 12, bottom: 12 },
                renderLineHighlight: "line",
                smoothScrolling: true,
                cursorBlinking: "smooth",
                readOnly: showSolution,
                contextmenu: false,
                overviewRulerLanes: 0,
                hideCursorInOverviewRuler: true,
                renderWhitespace: "none",
                folding: false,
                glyphMargin: false,
                lineDecorationsWidth: 8,
                lineNumbersMinChars: 3,
              }}
              data-testid="editor-code"
            />
          </div>

          {/* Output / Hints Panel */}
          <div className="border-t border-border bg-card/20 flex flex-col" style={{ minHeight: "180px", maxHeight: "40%" }}>
            <Tabs value={activeOutputTab} onValueChange={setActiveOutputTab} className="flex flex-col h-full">
              <div className="flex items-center border-b border-border px-2 pt-1 shrink-0">
                <TabsList className="h-8 bg-transparent gap-0 p-0">
                  <TabsTrigger
                    value="output"
                    className="text-xs px-3 h-8 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    data-testid="tab-output"
                  >
                    <Terminal className="w-3 h-3 mr-1.5" />
                    Output
                    {output && (
                      <span className="ml-1.5">
                        {output.passed ? (
                          <CheckCircle2 className="w-3 h-3 text-green-500" />
                        ) : output.success ? (
                          <XCircle className="w-3 h-3 text-yellow-500" />
                        ) : (
                          <XCircle className="w-3 h-3 text-red-500" />
                        )}
                      </span>
                    )}
                  </TabsTrigger>
                  <TabsTrigger
                    value="hints"
                    className="text-xs px-3 h-8 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    data-testid="tab-hints"
                  >
                    <Lightbulb className="w-3 h-3 mr-1.5" />
                    Hints
                    {hint && <span className="ml-1 w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block" />}
                  </TabsTrigger>
                </TabsList>

                {output && (
                  <div className="ml-auto flex items-center gap-2 px-2">
                    {output.passed ? (
                      <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span className="font-medium">Tests Passed</span>
                      </div>
                    ) : output.success ? (
                      <div className="flex items-center gap-1.5 text-xs text-yellow-600 dark:text-yellow-400">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Wrong Answer</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Error</span>
                      </div>
                    )}
                    {output.executionTime !== undefined && (
                      <span className="text-xs text-muted-foreground">
                        {output.executionTime}ms
                      </span>
                    )}
                  </div>
                )}
              </div>

              <TabsContent value="output" className="flex-1 m-0 overflow-auto">
                {executeMutation.isPending ? (
                  <div className="flex items-center gap-2 p-4 text-sm text-muted-foreground">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <span>Executing code...</span>
                  </div>
                ) : output ? (
                  <div className="p-3">
                    <pre
                      className={`text-xs font-mono whitespace-pre-wrap leading-relaxed p-3 rounded-md ${
                        output.passed
                          ? "bg-green-50 dark:bg-green-950/20 text-green-900 dark:text-green-300"
                          : output.success
                          ? "bg-card text-foreground"
                          : "bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-300"
                      }`}
                      data-testid="text-output"
                    >
                      {output.output}
                    </pre>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-sm text-muted-foreground gap-2">
                    <Terminal className="w-4 h-4" />
                    <span>Run your code to see output</span>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="hints" className="flex-1 m-0 overflow-auto">
                {hintMutation.isPending ? (
                  <div className="flex items-center gap-2 p-4 text-sm text-muted-foreground">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <span>Analyzing your code...</span>
                  </div>
                ) : hint ? (
                  <div className="p-4 space-y-3">
                    <div className="p-3 rounded-md bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800">
                      <p className="text-sm text-yellow-800 dark:text-yellow-300 font-medium">
                        {hint.feedback}
                      </p>
                    </div>
                    {hint.hints.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Step-by-step hints</p>
                        {hint.hints.map((h, i) => (
                          <div
                            key={i}
                            className="flex gap-2.5 text-sm text-foreground/80"
                            data-testid={`hint-item-${i}`}
                          >
                            <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {hint.solutionApproach && (
                      <div className="pt-1">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1.5">Approach</p>
                        <p className="text-sm text-foreground/80 italic">{hint.solutionApproach}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full gap-2 text-center px-6">
                    <Lightbulb className="w-8 h-8 text-muted-foreground/40" />
                    <p className="text-sm text-muted-foreground">Click "Get Hint" to receive personalized feedback based on your current code</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
