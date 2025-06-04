import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "~/server/database/schema";

const db = drizzle(process.env.DATABASE_URL!, { schema });

export function useDrizzle() {
    return db;
}

export const tables = schema;

export { sql, eq, and, or, asc, desc } from "drizzle-orm";

export type { InferSelectModel, InferInsertModel } from "drizzle-orm";
