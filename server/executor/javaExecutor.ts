import { execSync, exec } from "child_process";
import { writeFileSync, mkdirSync, rmSync, existsSync } from "fs";
import { join } from "path";
import { randomUUID } from "crypto";
import type { ExecuteResult, Exercise } from "@shared/schema";

const JAVA_TIMEOUT = 10000;
const TEMP_DIR = "/tmp/java_sandbox";

function ensureTempDir() {
  if (!existsSync(TEMP_DIR)) {
    mkdirSync(TEMP_DIR, { recursive: true });
  }
}

export async function executeJava(
  code: string,
  exercise: Exercise
): Promise<ExecuteResult> {
  const start = Date.now();
  ensureTempDir();

  const id = randomUUID().replace(/-/g, "").slice(0, 8);
  const workDir = join(TEMP_DIR, id);
  mkdirSync(workDir, { recursive: true });

  const className = extractClassName(code) || "Main";
  const filePath = join(workDir, `${className}.java`);

  try {
    writeFileSync(filePath, code, "utf-8");

    try {
      execSync(`javac ${filePath}`, {
        cwd: workDir,
        timeout: 15000,
        stdio: "pipe",
      });
    } catch (compileErr: unknown) {
      const msg = (compileErr as { stderr?: Buffer }).stderr?.toString() || String(compileErr);
      const cleaned = msg.replace(new RegExp(workDir, "g"), "");
      return {
        output: `Compilation Error:\n${cleaned.trim()}`,
        success: false,
        passed: false,
        error: cleaned,
        executionTime: Date.now() - start,
      };
    }

    return new Promise((resolve) => {
      exec(
        `java -cp ${workDir} ${className}`,
        {
          timeout: JAVA_TIMEOUT,
          cwd: workDir,
        },
        (error, stdout, stderr) => {
          const elapsed = Date.now() - start;
          rmSync(workDir, { recursive: true, force: true });

          if (error && !stdout) {
            const msg = stderr || error.message;
            resolve({
              output: `Runtime Error:\n${msg.trim()}`,
              success: false,
              passed: false,
              error: msg,
              executionTime: elapsed,
            });
            return;
          }

          const output = stdout.trim();
          const passed = validateJavaOutput(output, exercise);

          resolve({
            output: output || "(no output)",
            success: true,
            passed,
            executionTime: elapsed,
          });
        }
      );
    });
  } catch (err: unknown) {
    rmSync(workDir, { recursive: true, force: true });
    const msg = err instanceof Error ? err.message : String(err);
    return {
      output: `Execution Error: ${msg}`,
      success: false,
      passed: false,
      error: msg,
      executionTime: Date.now() - start,
    };
  }
}

function extractClassName(code: string): string | null {
  const match = code.match(/public\s+class\s+(\w+)/);
  return match ? match[1] : null;
}

function validateJavaOutput(output: string, exercise: Exercise): boolean {
  switch (exercise.id) {
    case "core-java.streams.filter-transform":
      return output.includes("[4, 16, 36, 64, 100]");
    case "core-java.streams.group-by-key":
      return (
        output.includes("a=[apple, avocado, apricot]") ||
        (output.includes("apple") && output.includes("avocado") && output.includes("apricot"))
      );
    case "core-java.streams.flatmap-deduplicate":
      return output.includes("[are, great, hello, java, streams, world]");
    case "core-java.streams.top-n-sorting":
      return output.includes("150");
    case "core-java.streams.statistics":
      return output.includes("81.17");
    case "core-java.streams.reduce-accumulate":
      return output.includes("Sum: 15") && output.includes("Product: 120");
    case "core-java.streams.partitioning":
      return (output.includes("[2, 4, 6, 8]") && output.includes("[1, 3, 5, 7]")) ||
        (output.includes("true=") && output.includes("false="));

    case "core-java.concurrency.fixed-thread-pool":
      return output.includes("[1, 4, 9, 16, 25]");
    case "core-java.concurrency.invoke-all":
      return (
        output.includes("Hello, Alice!") &&
        output.includes("Hello, Bob!") &&
        output.includes("Hello, Charlie!")
      );
    case "core-java.concurrency.scheduled-tasks":
      return output.includes("Heartbeat: 1") && output.includes("Heartbeat: 3");
    case "core-java.concurrency.supply-async":
      return output.includes("3628800");
    case "core-java.concurrency.compose-async":
      return output.includes("Profile:") && output.includes("42");
    case "core-java.concurrency.parallel-futures":
      return output.includes("94.97");
    case "core-java.concurrency.error-handling":
      return output.includes("FALLBACK_DATA") && output.includes("Simulated network failure");
    case "core-java.concurrency.combine-futures":
      return output.includes("Alice") && output.includes("95");

    case "core-java.collections.hashmap-ops":
      return output.includes("France") && output.includes("Paris");
    case "core-java.collections.frequency-counter":
      return output.includes("apple") && output.includes("3");
    case "core-java.collections.stack-queue":
      return (output.includes("3, 2, 1") || output.includes("3,2,1")) &&
        (output.includes("1, 2, 3") || output.includes("1,2,3"));
    case "core-java.collections.treemap-navigable":
      return output.includes("Carol") && output.includes("David");
    case "core-java.collections.priority-queue":
      return output.includes("Bug fix") || output.includes("1)");

    case "databases.nosql.query-documents":
      return output.includes("Alice") && output.includes("Charlie") && output.includes("Diana");
    case "databases.nosql.aggregation-pipeline":
      return output.includes("electronics") && output.includes("2400");
    case "databases.nosql.document-updates":
      return output.includes("stock=50") && output.includes("refurbished");
    case "databases.nosql.nested-array-queries":
      return output.includes("Algorithms") && output.includes("Databases");
    case "databases.nosql.join-pattern":
      return output.includes("ORD-001") && output.includes("Alice") && output.includes("alice@example.com");

    default:
      if (exercise.area === "Spring & Spring Boot") {
        return output.includes("PASS");
      }
      return output.length > 0;
  }
}
