import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "@moon-ecommerce/packages-database";

const db = drizzle(process.env.DATABASE_URL!, { schema });

export function useDrizzle() {
    return db;
}

export const tables = schema;

export {
    sql,
    eq,
    and,
    or,
    asc,
    desc,
    count,
    gte,
    inArray,
    lt,
    sum,
    like,
    ilike,
} from "drizzle-orm";
