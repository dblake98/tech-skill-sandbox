import Database from "better-sqlite3";
import type { ExecuteResult } from "@shared/schema";
import type { Challenge } from "@shared/schema";

export function executeSql(code: string, challenge: Challenge): ExecuteResult {
  const start = Date.now();
  
  if (!challenge.testSetupSql) {
    return { output: "No SQL schema defined for this challenge", success: false, passed: false };
  }

  let db: InstanceType<typeof Database> | null = null;
  try {
    db = new Database(":memory:");
    db.exec(challenge.testSetupSql);

    const stmt = db.prepare(code.trim());
    const rows = stmt.all();

    if (rows.length === 0) {
      return {
        output: "(0 rows returned)",
        success: true,
        passed: false,
        executionTime: Date.now() - start,
      };
    }

    const headers = Object.keys(rows[0] as object);
    const colWidths = headers.map((h) => {
      const maxVal = Math.max(
        h.length,
        ...rows.map((r) => String((r as Record<string, unknown>)[h] ?? "NULL").length)
      );
      return Math.min(maxVal, 30);
    });

    const separator = colWidths.map((w) => "-".repeat(w + 2)).join("+");
    const headerRow = headers
      .map((h, i) => ` ${h.padEnd(colWidths[i])} `)
      .join("|");
    const dataRows = rows.map((row) =>
      headers
        .map((h, i) => ` ${String((row as Record<string, unknown>)[h] ?? "NULL").padEnd(colWidths[i])} `)
        .join("|")
    );

    const table = [headerRow, separator, ...dataRows].join("\n");
    const output = `${table}\n\n(${rows.length} row${rows.length !== 1 ? "s" : ""} returned)`;

    const passed = validateSqlOutput(rows, challenge);

    return {
      output,
      success: true,
      passed,
      executionTime: Date.now() - start,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      output: `SQL Error: ${msg}`,
      success: false,
      passed: false,
      error: msg,
      executionTime: Date.now() - start,
    };
  } finally {
    if (db) db.close();
  }
}

function validateSqlOutput(rows: unknown[], challenge: Challenge): boolean {
  if (!rows || rows.length === 0) return false;

  switch (challenge.id) {
    case "sql-001":
      return (
        rows.length === 4 &&
        (rows as Record<string, unknown>[]).every((r) => r.salary !== undefined && r.name !== undefined) &&
        (rows[0] as Record<string, unknown>).salary === 160000
      );
    case "sql-002":
      return (
        rows.length >= 6 &&
        (rows as Record<string, unknown>[]).some(
          (r) => r.employee_name && r.department_name && r.location
        )
      );
    case "sql-003":
      return (
        rows.length >= 1 &&
        (rows as Record<string, unknown>[]).every(
          (r) => r.department && r.employee_count !== undefined && r.avg_salary !== undefined
        ) &&
        (rows as Record<string, unknown>[]).every((r) => Number(r.employee_count) > 2)
      );
    case "sql-004":
      return (
        rows.length >= 1 &&
        (rows as Record<string, unknown>[]).some((r) => r.dept_rank !== undefined)
      );
    case "sql-005":
      return (
        rows.length === 1 &&
        ((rows[0] as Record<string, unknown>).second_highest_salary === 140000)
      );
    default:
      return rows.length > 0;
  }
}
