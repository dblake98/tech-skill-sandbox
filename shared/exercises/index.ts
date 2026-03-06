import type { Exercise, Area, Skill } from "../schema";
import { coreJavaExercises } from "./core-java";
import { databaseExercises } from "./databases";
import { springExercises } from "./spring";

export const exercises: Exercise[] = [
  ...coreJavaExercises,
  ...databaseExercises,
  ...springExercises,
];

const oldIdToNewId: Record<string, string> = {
  "sql-001": "databases.sql-dml.basic-select",
  "sql-002": "databases.sql-dml.join-tables",
  "sql-003": "databases.sql-dml.aggregation",
  "sql-004": "databases.sql-dml.window-functions",
  "sql-005": "databases.sql-dml.cte",
  "streams-001": "core-java.streams.filter-transform",
  "streams-002": "core-java.streams.group-by-key",
  "streams-003": "core-java.streams.flatmap-deduplicate",
  "streams-004": "core-java.streams.top-n-sorting",
  "streams-005": "core-java.streams.statistics",
  "cf-001": "core-java.concurrency.supply-async",
  "cf-002": "core-java.concurrency.compose-async",
  "cf-003": "core-java.concurrency.parallel-futures",
  "cf-004": "core-java.concurrency.error-handling",
  "es-001": "core-java.concurrency.fixed-thread-pool",
  "es-002": "core-java.concurrency.invoke-all",
  "es-003": "core-java.concurrency.scheduled-tasks",
  "nosql-001": "databases.nosql.query-documents",
  "nosql-002": "databases.nosql.aggregation-pipeline",
  "nosql-003": "databases.nosql.document-updates",
  "nosql-004": "databases.nosql.nested-array-queries",
  "nosql-005": "databases.nosql.join-pattern",
};

export function resolveExerciseId(id: string): string {
  return oldIdToNewId[id] ?? id;
}

export function getExerciseById(id: string): Exercise | undefined {
  const resolvedId = resolveExerciseId(id);
  return exercises.find((e) => e.id === resolvedId);
}

export function getExercisesByArea(area: Area): Exercise[] {
  return exercises.filter((e) => e.area === area);
}

export function getExercisesBySkill(skill: Skill): Exercise[] {
  return exercises.filter((e) => e.skill === skill);
}

export function getRandomExercise(area?: Area, excludeId?: string): Exercise {
  const pool = area
    ? exercises.filter((e) => e.area === area && e.id !== excludeId)
    : exercises.filter((e) => e.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}

export const areas: Area[] = ["Core Java", "Databases", "Spring & Spring Boot"];

export const skillsByArea: Record<Area, Skill[]> = {
  "Core Java": ["Streams", "Concurrency", "Collections"],
  "Databases": ["SQL — DDL", "SQL — DML", "NoSQL Patterns"],
  "Spring & Spring Boot": ["Controllers", "Services", "Repository", "ORM", "Caching"],
};
