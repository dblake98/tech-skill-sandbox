import { runInNewContext } from "vm";
import type { ExecuteResult } from "@shared/schema";
import type { Challenge } from "@shared/schema";

type Doc = Record<string, unknown>;

class MockCollection {
  private docs: Doc[];

  constructor(initialDocs: Doc[] = []) {
    this.docs = JSON.parse(JSON.stringify(initialDocs));
  }

  find(filter: Doc = {}, projection: Doc = {}): Doc[] {
    let results = this.docs.filter((doc) => matchFilter(doc, filter));
    if (Object.keys(projection).length > 0) {
      results = results.map((doc) => applyProjection(doc, projection));
    }
    return results;
  }

  findOne(filter: Doc = {}, projection: Doc = {}): Doc | null {
    const results = this.find(filter, projection);
    return results[0] ?? null;
  }

  insertOne(doc: Doc): { acknowledged: boolean; insertedId: unknown } {
    const newDoc = { _id: this.docs.length + 1, ...doc };
    this.docs.push(newDoc);
    return { acknowledged: true, insertedId: newDoc._id };
  }

  insertMany(docs: Doc[]): { acknowledged: boolean; insertedIds: unknown[] } {
    const ids: unknown[] = [];
    for (const doc of docs) {
      const newDoc = { _id: this.docs.length + 1, ...doc };
      this.docs.push(newDoc);
      ids.push(newDoc._id);
    }
    return { acknowledged: true, insertedIds: ids };
  }

  updateOne(filter: Doc, update: Doc): { matchedCount: number; modifiedCount: number } {
    const idx = this.docs.findIndex((doc) => matchFilter(doc, filter));
    if (idx === -1) return { matchedCount: 0, modifiedCount: 0 };
    this.docs[idx] = applyUpdate(this.docs[idx], update);
    return { matchedCount: 1, modifiedCount: 1 };
  }

  updateMany(filter: Doc, update: Doc): { matchedCount: number; modifiedCount: number } {
    let count = 0;
    for (let i = 0; i < this.docs.length; i++) {
      if (matchFilter(this.docs[i], filter)) {
        this.docs[i] = applyUpdate(this.docs[i], update);
        count++;
      }
    }
    return { matchedCount: count, modifiedCount: count };
  }

  deleteOne(filter: Doc): { deletedCount: number } {
    const idx = this.docs.findIndex((doc) => matchFilter(doc, filter));
    if (idx === -1) return { deletedCount: 0 };
    this.docs.splice(idx, 1);
    return { deletedCount: 1 };
  }

  aggregate(pipeline: Doc[]): Doc[] {
    let docs = JSON.parse(JSON.stringify(this.docs)) as Doc[];
    for (const stage of pipeline) {
      if (stage.$match) docs = docs.filter((d) => matchFilter(d, stage.$match as Doc));
      else if (stage.$group) docs = groupDocs(docs, stage.$group as Doc);
      else if (stage.$sort) docs = sortDocs(docs, stage.$sort as Doc);
      else if (stage.$project) docs = docs.map((d) => applyAggProject(d, stage.$project as Doc, docs));
      else if (stage.$limit) docs = docs.slice(0, stage.$limit as number);
      else if (stage.$skip) docs = docs.slice(stage.$skip as number);
      else if (stage.$lookup) docs = lookupDocs(docs, stage.$lookup as Doc, this as unknown as MockDb);
      else if (stage.$unwind) docs = unwindDocs(docs, stage.$unwind as string);
    }
    return docs;
  }
}

interface MockDb {
  [key: string]: MockCollection;
}

function matchFilter(doc: Doc, filter: Doc): boolean {
  if (!filter || Object.keys(filter).length === 0) return true;
  return Object.entries(filter).every(([key, condition]) => {
    const val = doc[key];
    if (condition === null || typeof condition !== "object" || Array.isArray(condition)) {
      return val === condition;
    }
    const cond = condition as Doc;
    if ("$gt" in cond) return Number(val) > Number(cond.$gt);
    if ("$gte" in cond) return Number(val) >= Number(cond.$gte);
    if ("$lt" in cond) return Number(val) < Number(cond.$lt);
    if ("$lte" in cond) return Number(val) <= Number(cond.$lte);
    if ("$eq" in cond) return val === cond.$eq;
    if ("$ne" in cond) return val !== cond.$ne;
    if ("$in" in cond) return (cond.$in as unknown[]).includes(val);
    if ("$nin" in cond) return !(cond.$nin as unknown[]).includes(val);
    if ("$exists" in cond) return cond.$exists ? key in doc : !(key in doc);
    if ("$elemMatch" in cond) {
      if (!Array.isArray(val)) return false;
      return (val as Doc[]).some((el) => matchFilter(el, cond.$elemMatch as Doc));
    }
    // Nested match
    return matchFilter(val as Doc, cond);
  });
}

function applyProjection(doc: Doc, projection: Doc): Doc {
  const hasInclusion = Object.values(projection).some((v) => v === 1);
  const result: Doc = {};
  if (hasInclusion) {
    for (const [k, v] of Object.entries(projection)) {
      if (v === 1 && k !== "_id") result[k] = doc[k];
    }
    if (projection._id !== 0) result._id = doc._id;
  } else {
    Object.assign(result, doc);
    for (const [k, v] of Object.entries(projection)) {
      if (v === 0) delete result[k];
    }
  }
  return result;
}

function applyUpdate(doc: Doc, update: Doc): Doc {
  const result = { ...doc };
  if (update.$set) {
    Object.assign(result, update.$set as Doc);
  }
  if (update.$unset) {
    for (const key of Object.keys(update.$unset as Doc)) {
      delete result[key];
    }
  }
  if (update.$push) {
    for (const [key, val] of Object.entries(update.$push as Doc)) {
      if (!Array.isArray(result[key])) result[key] = [];
      (result[key] as unknown[]).push(val);
    }
  }
  if (update.$pull) {
    for (const [key, val] of Object.entries(update.$pull as Doc)) {
      if (Array.isArray(result[key])) {
        result[key] = (result[key] as unknown[]).filter((v) => v !== val);
      }
    }
  }
  if (update.$inc) {
    for (const [key, val] of Object.entries(update.$inc as Doc)) {
      result[key] = (Number(result[key] ?? 0) + Number(val));
    }
  }
  return result;
}

function groupDocs(docs: Doc[], groupStage: Doc): Doc[] {
  const groups: Map<string, Doc> = new Map();
  for (const doc of docs) {
    const idExpr = groupStage._id as string | Doc;
    let groupKey: unknown;
    if (typeof idExpr === "string" && idExpr.startsWith("$")) {
      groupKey = doc[idExpr.slice(1)];
    } else {
      groupKey = idExpr;
    }
    const keyStr = JSON.stringify(groupKey);
    if (!groups.has(keyStr)) {
      groups.set(keyStr, { _id: groupKey });
    }
    const group = groups.get(keyStr)!;
    for (const [field, expr] of Object.entries(groupStage)) {
      if (field === "_id") continue;
      const op = expr as Doc;
      if ("$sum" in op) {
        const val = op.$sum as string | number;
        if (typeof val === "string" && val.startsWith("$")) {
          group[field] = (Number(group[field] ?? 0) + Number(doc[val.slice(1)] ?? 0));
        } else {
          group[field] = (Number(group[field] ?? 0) + Number(val));
        }
      } else if ("$avg" in op) {
        const val = op.$avg as string;
        const fieldRef = val.startsWith("$") ? val.slice(1) : val;
        if (!group.__avg_count__) (group.__avg_count__ as Record<string, number>) = {};
        const counts = group.__avg_count__ as Record<string, number>;
        counts[field] = (counts[field] ?? 0) + 1;
        group[field] = ((Number(group[field] ?? 0) * (counts[field] - 1)) + Number(doc[fieldRef] ?? 0)) / counts[field];
      } else if ("$count" in op) {
        group[field] = (Number(group[field] ?? 0) + 1);
      } else if ("$push" in op) {
        const val = op.$push as string;
        const fieldRef = typeof val === "string" && val.startsWith("$") ? val.slice(1) : null;
        if (!Array.isArray(group[field])) group[field] = [];
        (group[field] as unknown[]).push(fieldRef ? doc[fieldRef] : val);
      } else if ("$first" in op) {
        const val = op.$first as string;
        const fieldRef = typeof val === "string" && val.startsWith("$") ? val.slice(1) : null;
        if (group[field] === undefined) {
          group[field] = fieldRef ? doc[fieldRef] : val;
        }
      } else if ("$max" in op) {
        const val = op.$max as string;
        const fieldRef = typeof val === "string" && val.startsWith("$") ? val.slice(1) : null;
        const cur = fieldRef ? doc[fieldRef] : val;
        if (group[field] === undefined || Number(cur) > Number(group[field])) {
          group[field] = cur;
        }
      } else if ("$min" in op) {
        const val = op.$min as string;
        const fieldRef = typeof val === "string" && val.startsWith("$") ? val.slice(1) : null;
        const cur = fieldRef ? doc[fieldRef] : val;
        if (group[field] === undefined || Number(cur) < Number(group[field])) {
          group[field] = cur;
        }
      }
    }
  }
  return Array.from(groups.values()).map((g) => {
    const clean = { ...g };
    delete clean.__avg_count__;
    return clean;
  });
}

function sortDocs(docs: Doc[], sortStage: Doc): Doc[] {
  return [...docs].sort((a, b) => {
    for (const [key, dir] of Object.entries(sortStage)) {
      const aVal = a[key];
      const bVal = b[key];
      const diff = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      if (diff !== 0) return diff * Number(dir);
    }
    return 0;
  });
}

function applyAggProject(doc: Doc, projection: Doc, _allDocs: Doc[]): Doc {
  const result: Doc = {};
  for (const [field, expr] of Object.entries(projection)) {
    if (expr === 0) continue;
    if (expr === 1) {
      result[field] = doc[field];
    } else if (typeof expr === "string" && expr.startsWith("$")) {
      result[field] = doc[expr.slice(1)];
    } else if (expr && typeof expr === "object") {
      const op = expr as Doc;
      if ("$arrayElemAt" in op) {
        const [arrExpr, idx] = op.$arrayElemAt as [string | unknown[], number];
        const arr = typeof arrExpr === "string" && arrExpr.startsWith("$")
          ? doc[arrExpr.slice(1)]
          : arrExpr;
        result[field] = Array.isArray(arr) ? arr[idx] : undefined;
      } else if ("$concat" in op) {
        const parts = op.$concat as (string | unknown)[];
        result[field] = parts
          .map((p) => typeof p === "string" && p.startsWith("$") ? doc[p.slice(1)] : p)
          .join("");
      } else if ("$toLower" in op) {
        const v = op.$toLower as string;
        const val = v.startsWith("$") ? doc[v.slice(1)] : v;
        result[field] = typeof val === "string" ? val.toLowerCase() : val;
      } else {
        result[field] = expr;
      }
    }
  }
  return result;
}

function lookupDocs(docs: Doc[], lookupStage: Doc, db: MockDb): Doc[] {
  const { from, localField, foreignField, as } = lookupStage as {
    from: string;
    localField: string;
    foreignField: string;
    as: string;
  };
  const foreignCol = db[from];
  if (!foreignCol) return docs;
  return docs.map((doc) => {
    const localVal = doc[localField];
    const matched = foreignCol.find({ [foreignField]: localVal });
    return { ...doc, [as]: matched };
  });
}

function unwindDocs(docs: Doc[], path: string): Doc[] {
  const field = path.startsWith("$") ? path.slice(1) : path;
  const result: Doc[] = [];
  for (const doc of docs) {
    const arr = doc[field];
    if (Array.isArray(arr)) {
      for (const item of arr) {
        result.push({ ...doc, [field]: item });
      }
    } else {
      result.push(doc);
    }
  }
  return result;
}

export function executeNoSql(code: string, challenge: Challenge): ExecuteResult {
  const start = Date.now();

  if (!challenge.noSqlSetup) {
    return { output: "No NoSQL schema defined for this challenge", success: false, passed: false };
  }

  try {
    const setupData = JSON.parse(challenge.noSqlSetup) as Record<string, Doc[]>;
    const db: MockDb = {};
    for (const [name, docs] of Object.entries(setupData)) {
      db[name] = new MockCollection(docs);
    }

    let output: unknown;
    const sandbox = {
      db,
      result: null as unknown,
      JSON,
    };

    const wrappedCode = `
      (function() {
        ${code}
      })()
    `;

    output = runInNewContext(wrappedCode, sandbox, { timeout: 5000 });

    const serialized = JSON.stringify(output, null, 2);
    const passed = validateNoSqlOutput(output as Doc[], challenge);

    return {
      output: serialized,
      success: true,
      passed,
      executionTime: Date.now() - start,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      output: `Error: ${msg}`,
      success: false,
      passed: false,
      error: msg,
      executionTime: Date.now() - start,
    };
  }
}

function validateNoSqlOutput(output: Doc[] | Doc | unknown, challenge: Challenge): boolean {
  if (output === null || output === undefined) return false;

  const arr = Array.isArray(output) ? output as Doc[] : [output as Doc];

  switch (challenge.id) {
    case "nosql-001":
      return (
        arr.length === 3 &&
        arr.every((r) => r.name !== undefined && r.age !== undefined && r._id === undefined) &&
        arr.some((r) => r.name === "Alice") &&
        arr.some((r) => r.name === "Charlie") &&
        arr.some((r) => r.name === "Diana")
      );
    case "nosql-002":
      return (
        arr.length === 3 &&
        arr.some((r) => r._id === "electronics" && Number(r.revenue) === 2400) &&
        arr.some((r) => r._id === "clothing" && Number(r.revenue) === 850)
      );
    case "nosql-003": {
      const doc = arr[0];
      return (
        doc !== undefined &&
        doc.name === "Laptop" &&
        doc.stock === 50 &&
        Array.isArray(doc.tags) &&
        (doc.tags as string[]).includes("refurbished") &&
        doc._id === undefined
      );
    }
    case "nosql-004":
      return (
        arr.length === 2 &&
        arr.some((r) => r.course === "Algorithms") &&
        arr.some((r) => r.course === "Databases") &&
        arr.every((r) => r._id === undefined)
      );
    case "nosql-005":
      return (
        arr.length === 3 &&
        arr.some((r) => r.orderId === "ORD-001" && r.customerName === "Alice") &&
        arr.some((r) => r.orderId === "ORD-002" && r.customerName === "Bob")
      );
    default:
      return arr.length > 0;
  }
}
