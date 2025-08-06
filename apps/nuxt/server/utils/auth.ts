import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "@moon-ecommerce/packages-database";

const db = drizzle(process.env.DATABASE_URL!, { schema });

export const auth = betterAuth({
    database: drizzleAdapter(db, { provider: "pg", usePlural: true }),
    emailAndPassword: {
        enabled: true,
    },
});
