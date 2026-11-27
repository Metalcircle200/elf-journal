import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import { resolveDatabaseUrl } from "./resolve-database-url";
import * as schema from "./schema";

let _db: NeonHttpDatabase<typeof schema> | null = null;

export function hasDatabase(): boolean {
  return Boolean(resolveDatabaseUrl());
}

export function getDb(): NeonHttpDatabase<typeof schema> {
  if (!_db) {
    const url = resolveDatabaseUrl();
    if (!url) {
      throw new Error("DATABASE_URL is not set");
    }
    const sql = neon(url);
    _db = drizzle(sql, { schema });
  }
  return _db;
}