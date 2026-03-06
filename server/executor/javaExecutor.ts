import { execSync, exec } from "child_process";
import { writeFileSync, mkdirSync, rmSync, existsSync } from "fs";
import { join } from "path";
import { randomUUID } from "crypto";
import type { ExecuteResult } from "@shared/schema";
import type { Challenge } from "@shared/schema";

const JAVA_TIMEOUT = 10000;
const TEMP_DIR = "/tmp/java_sandbox";

function ensureTempDir() {
  if (!existsSync(TEMP_DIR)) {
    mkdirSync(TEMP_DIR, { recursive: true });
  }
}

export async function executeJava(
  code: string,
  challenge: Challenge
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
          const passed = validateJavaOutput(output, challenge);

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

function validateJavaOutput(output: string, challenge: Challenge): boolean {
  switch (challenge.id) {
    case "streams-001":
      return output.includes("[4, 16, 36, 64, 100]");
    case "streams-002":
      return (
        output.includes("a=[apple, avocado, apricot]") ||
        (output.includes("apple") && output.includes("avocado") && output.includes("apricot"))
      );
    case "streams-003":
      return output.includes("[are, great, hello, java, streams, world]");
    case "streams-004":
      return output.includes("150");
    case "streams-005":
      return output.includes("81.17");
    case "cf-001":
      return output.includes("3628800");
    case "cf-002":
      return output.includes("Profile:") && output.includes("42");
    case "cf-003":
      return output.includes("94.97");
    case "cf-004":
      return output.includes("FALLBACK_DATA") && output.includes("Simulated network failure");
    case "es-001":
      return output.includes("[1, 4, 9, 16, 25]");
    case "es-002":
      return (
        output.includes("Hello, Alice!") &&
        output.includes("Hello, Bob!") &&
        output.includes("Hello, Charlie!")
      );
    case "es-003":
      return output.includes("Heartbeat: 1") && output.includes("Heartbeat: 3");
    default:
      return output.length > 0;
  }
}
