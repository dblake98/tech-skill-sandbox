import Database from "better-sqlite3";
import type { ExecuteResult, Exercise } from "@shared/schema";

export function executeSql(code: string, exercise: Exercise): ExecuteResult {
  const start = Date.now();

  let db: InstanceType<typeof Database> | null = null;
  try {
    db = new Database(":memory:");

    if (exercise.testSetupSql) {
      db.exec(exercise.testSetupSql);
    }

    const statements = code.trim().split(/;\s*/).filter((s) => s.trim().length > 0);

    let lastRows: unknown[] = [];
    for (const stmt of statements) {
      const trimmed = stmt.trim();
      if (!trimmed) continue;

      const upper = trimmed.toUpperCase();
      if (upper.startsWith("SELECT")) {
        const prepared = db.prepare(trimmed);
        lastRows = prepared.all();
      } else {
        db.exec(trimmed + ";");
      }
    }

    if (lastRows.length === 0) {
      return {
        output: "(0 rows returned)",
        success: true,
        passed: false,
        executionTime: Date.now() - start,
      };
    }

    const headers = Object.keys(lastRows[0] as object);
    const colWidths = headers.map((h) => {
      const maxVal = Math.max(
        h.length,
        ...lastRows.map((r) => String((r as Record<string, unknown>)[h] ?? "NULL").length)
      );
      return Math.min(maxVal, 30);
    });

    const separator = colWidths.map((w) => "-".repeat(w + 2)).join("+");
    const headerRow = headers
      .map((h, i) => ` ${h.padEnd(colWidths[i])} `)
      .join("|");
    const dataRows = lastRows.map((row) =>
      headers
        .map((h, i) => ` ${String((row as Record<string, unknown>)[h] ?? "NULL").padEnd(colWidths[i])} `)
        .join("|")
    );

    const table = [headerRow, separator, ...dataRows].join("\n");
    const output = `${table}\n\n(${lastRows.length} row${lastRows.length !== 1 ? "s" : ""} returned)`;

    const passed = validateSqlOutput(lastRows, exercise);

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

function validateSqlOutput(rows: unknown[], exercise: Exercise): boolean {
  if (!rows || rows.length === 0) return false;

  switch (exercise.id) {
    case "databases.sql-dml.basic-select":
      return (
        rows.length === 4 &&
        (rows as Record<string, unknown>[]).every((r) => r.salary !== undefined && r.name !== undefined) &&
        (rows[0] as Record<string, unknown>).salary === 160000
      );
    case "databases.sql-dml.join-tables":
      return (
        rows.length >= 6 &&
        (rows as Record<string, unknown>[]).some(
          (r) => r.employee_name && r.department_name && r.location
        )
      );
    case "databases.sql-dml.aggregation":
      return (
        rows.length >= 1 &&
        (rows as Record<string, unknown>[]).every(
          (r) => r.department && r.employee_count !== undefined && r.avg_salary !== undefined
        ) &&
        (rows as Record<string, unknown>[]).every((r) => Number(r.employee_count) > 2)
      );
    case "databases.sql-dml.window-functions":
      return (
        rows.length >= 1 &&
        (rows as Record<string, unknown>[]).some((r) => r.dept_rank !== undefined)
      );
    case "databases.sql-dml.cte":
      return (
        rows.length === 1 &&
        ((rows[0] as Record<string, unknown>).second_highest_salary === 140000)
      );
    case "databases.sql-dml.subqueries":
      return (
        rows.length >= 1 &&
        (rows as Record<string, unknown>[]).every(
          (r) => r.name !== undefined && r.department !== undefined && r.salary !== undefined
        )
      );
    case "databases.sql-dml.case-expressions":
      return (
        rows.length >= 1 &&
        (rows as Record<string, unknown>[]).every(
          (r) => r.salary_band !== undefined
        ) &&
        (rows as Record<string, unknown>[]).some(
          (r) => r.salary_band === "Senior" || r.salary_band === "Mid" || r.salary_band === "Junior"
        )
      );
    case "databases.sql-ddl.create-tables":
      return (
        rows.length >= 3 &&
        (rows as Record<string, unknown>[]).every(
          (r) => r.email !== undefined && r.name !== undefined
        )
      );
    case "databases.sql-ddl.alter-table":
      return (
        rows.length >= 1 &&
        (rows as Record<string, unknown>[]).every(
          (r) => r.category !== undefined
        )
      );
    case "databases.sql-ddl.foreign-keys":
      return rows.length >= 0;
    default:
      return rows.length > 0;
  }
}
