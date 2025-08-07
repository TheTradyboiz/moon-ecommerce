import process from 'node:process'
import * as schema from '@moon-ecommerce/packages-database'
import { drizzle } from 'drizzle-orm/node-postgres'
import 'dotenv/config'

const db = drizzle(process.env.DATABASE_URL!, { schema })

export function useDrizzle() {
    return db
}

export const tables = schema

export {
    and,
    asc,
    count,
    desc,
    eq,
    gte,
    ilike,
    inArray,
    like,
    lt,
    or,
    sql,
    sum,
} from 'drizzle-orm'
